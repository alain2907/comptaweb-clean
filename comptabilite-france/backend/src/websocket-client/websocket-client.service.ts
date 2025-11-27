import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { io, Socket } from 'socket.io-client';
import { EntreprisesService } from '../entreprises/entreprises.service';
import { ExercicesService } from '../exercices/exercices.service';
import { EcrituresService } from '../ecritures/ecritures.service';
import { ComptesService } from '../comptes/comptes.service';
import { BalanceService } from '../balance/balance.service';
import { BalanceProgressiveService } from '../balance-progressive/balance-progressive.service';
import { GrandLivreService } from '../grand-livre/grand-livre.service';
import { EtatsService } from '../etats/etats.service';
import { JournauxService } from '../journaux/journaux.service';
import { TauxTVAService } from '../taux-tva/taux-tva.service';
import { FECService } from '../fec/fec.service';
import { FacturesService } from '../factures/factures.service';
import { FacturesAutoService } from '../factures/factures-auto.service';
import { LibelleCompteMapService } from '../libelle-compte-maps/libelle-compte-map.service';
import { BilanService } from '../bilan/bilan.service';
import { CompteResultatService } from '../compte-resultat/compte-resultat.service';

/**
 * Client WebSocket pour se connecter au serveur Koyeb
 *
 * Ce service permet au backend local de recevoir des commandes depuis Koyeb
 * et d'exécuter des opérations sur la base SQLite locale
 */
@Injectable()
export class WebSocketClientService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(WebSocketClientService.name);
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;

  constructor(
    private configService: ConfigService,
    private entreprisesService: EntreprisesService,
    private exercicesService: ExercicesService,
    private ecrituresService: EcrituresService,
    private comptesService: ComptesService,
    private balanceService: BalanceService,
    private balanceProgressiveService: BalanceProgressiveService,
    private grandLivreService: GrandLivreService,
    private etatsService: EtatsService,
    private journauxService: JournauxService,
    private tauxTvaService: TauxTVAService,
    private fecService: FECService,
    private facturesService: FacturesService,
    private facturesAutoService: FacturesAutoService,
    private libelleCompteMapService: LibelleCompteMapService,
    private bilanService: BilanService,
    private compteResultatService: CompteResultatService,
  ) {}

  onModuleInit() {
    // Connexion automatique au démarrage seulement si WS_CLIENT_URL ou CLOUD_API_URL est défini
    const wsClientUrl = this.configService.get<string>('WS_CLIENT_URL');
    const cloudApiUrl = this.configService.get<string>('CLOUD_API_URL');

    if (wsClientUrl || cloudApiUrl) {
      this.connect();
    } else {
      this.logger.log('WebSocket client désactivé (WS_CLIENT_URL et CLOUD_API_URL non configurés)');
    }
  }

  onModuleDestroy() {
    this.disconnect();
  }

  /**
   * Se connecter au serveur Koyeb WebSocket
   */
  connect() {
    // Lire WS_CLIENT_URL en priorité, sinon fallback sur CLOUD_API_URL
    const wsClientUrl = this.configService.get<string>('WS_CLIENT_URL');
    const cloudApiUrl = this.configService.get<string>('CLOUD_API_URL', 'http://localhost:3002');
    const userId = this.configService.get<string>('USER_ID', 'test-user-1');
    const machineKey = this.configService.get<string>('MACHINE_KEY', 'test-machine-1');

    // Si WS_CLIENT_URL est défini, l'utiliser directement (inclut déjà /client)
    // Sinon, construire l'URL depuis CLOUD_API_URL
    const socketUrl = wsClientUrl || `${cloudApiUrl.replace('/api', '')}/client`;

    this.logger.log(`Connexion au serveur WebSocket: ${socketUrl}`);

    this.socket = io(socketUrl, {
      auth: {
        userId,
        machineKey,
      },
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      transports: ['websocket', 'polling'], // Essayer WebSocket d'abord
      upgrade: true,
      forceNew: true,
    });

    this.setupEventHandlers();
  }

  /**
   * Configurer les gestionnaires d'événements WebSocket
   */
  private setupEventHandlers() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      this.logger.log('✅ Connecté au serveur Koyeb');
      this.reconnectAttempts = 0;
    });

    this.socket.on('connected', (data) => {
      this.logger.log(`Message du serveur: ${data.message}`);
    });

    this.socket.on('disconnect', (reason) => {
      this.logger.warn(`❌ Déconnecté du serveur: ${reason}`);
    });

    this.socket.on('connect_error', (error) => {
      this.reconnectAttempts++;
      this.logger.error(`Erreur de connexion (tentative ${this.reconnectAttempts}/${this.maxReconnectAttempts}): ${error.message}`);
    });

    this.socket.on('pong', (data) => {
      this.logger.debug(`Pong reçu: ${data.timestamp}`);
    });

    // Écouter les commandes du serveur
    this.socket.on('command:execute', async (data: {
      commandId: string;
      command: string;
      params: any;
    }) => {
      this.logger.log(`📨 Commande reçue: ${data.command} (${data.commandId})`);

      try {
        // Exécuter la commande
        const result = await this.executeCommand(data.command, data.params);

        // Renvoyer le résultat
        this.socket?.emit('command:response', {
          commandId: data.commandId,
          result,
        });

        this.logger.log(`✅ Commande ${data.commandId} exécutée avec succès`);
      } catch (error) {
        // Renvoyer l'erreur
        this.socket?.emit('command:response', {
          commandId: data.commandId,
          error: error.message || 'Erreur inconnue',
        });

        this.logger.error(`❌ Erreur lors de l'exécution de ${data.commandId}: ${error.message}`);
      }
    });
  }

  /**
   * Exécuter une commande reçue du serveur
   */
  private async executeCommand(command: string, params: any): Promise<any> {
    this.logger.debug(`Exécution de la commande: ${command}`, params);

    // Router les commandes vers les méthodes appropriées
    switch (command) {
      // Test
      case 'test:ping':
        return { pong: true, timestamp: params.timestamp, serverTime: Date.now() };

      // Status
      case 'status':
        return this.executeStatus();

      // Entreprises
      case 'entreprises:list':
        return this.executeEntreprisesList(params);
      case 'entreprises:get':
        return this.executeEntreprisesGet(params);
      case 'entreprises:create':
        return this.executeEntreprisesCreate(params);

      // Exercices
      case 'exercices:list':
        return this.executeExercicesList(params);
      case 'exercices:create':
        return this.executeExercicesCreate(params);
      case 'exercices:update':
        return this.executeExercicesUpdate(params);

      // Journaux
      case 'journaux:list':
        return this.executeJournauxList(params);
      case 'journaux:get':
        return this.executeJournauxGet(params);
      case 'journaux:create':
        return this.executeJournauxCreate(params);
      case 'journaux:update':
        return this.executeJournauxUpdate(params);
      case 'journaux:delete':
        return this.executeJournauxDelete(params);

      // Écritures
      case 'ecritures:list':
        return this.executeEcrituresList(params);
      case 'ecritures:get':
        return this.executeEcrituresGet(params);
      case 'ecritures:create':
        return this.executeEcrituresCreate(params);
      case 'ecritures:update':
        return this.executeEcrituresUpdate(params);
      case 'ecritures:delete':
        return this.executeEcrituresDelete(params);

      // Comptes
      case 'comptes:list':
        return this.executeComptesList(params);
      case 'comptes:search':
        return this.executeComptesSearch(params);
      case 'comptes:create':
        return this.executeComptesCreate(params);
      case 'comptes:update':
        return this.executeComptesUpdate(params);
      case 'comptes:fusionner':
        return this.executeComptesFusionner(params);

      // Taux TVA
      case 'taux-tva:list':
        return this.executeTauxTvaList(params);

      // Balance Comptable
      case 'balance:get':
        return this.executeBalanceGet(params);

      // Bilan Comptable
      case 'bilan:get':
        return this.executeBilanGet(params);
      case 'bilan:detail':
        return this.executeBilanDetail(params);
      case 'bilan:updateMapping':
        return this.executeBilanUpdateMapping(params);

      // Compte de Résultat
      case 'compte-resultat:get':
        return this.executeCompteResultatGet(params);
      case 'compte-resultat:detail':
        return this.executeCompteResultatDetail(params);

      // Balance Progressive
      case 'balance-progressive:get':
        return this.executeBalanceProgressiveGet(params);

      // Grand Livre Comptable
      case 'grand-livre:get':
        return this.executeGrandLivreGet(params);

      // États
      case 'etats:balance':
        return this.executeEtatsBalance(params);
      case 'etats:grand-livre':
        return this.executeEtatsGrandLivre(params);

      // FEC
      case 'fec:import':
        return this.executeFecImport(params);

      // Factures
      case 'factures:prochain-numero':
        return this.executeFacturesProchainNumero(params);
      case 'factures:balance-clients':
        return this.executeFacturesBalanceClients(params);
      case 'factures:incrementer':
        return this.executeFacturesIncrementer(params);

      // Libellé-Compte Maps
      case 'libelle-compte-maps:find':
        return this.executeLibelleCompteMapsFindByEntreprise(params);
      case 'libelle-compte-maps:upsert':
        return this.executeLibelleCompteMapsUpsert(params);
      case 'libelle-compte-maps:delete':
        return this.executeLibelleCompteMapsDelete(params);

      default:
        throw new Error(`Commande inconnue: ${command}`);
    }
  }

  // ==========================================
  // HANDLERS - À implémenter avec les vrais services
  // ==========================================

  /**
   * Exécuter la commande status - Renvoyer l'état du backend local
   */
  private async executeStatus(): Promise<any> {
    const fs = require('fs');
    const path = require('path');

    const userId = this.configService.get<string>('USER_ID');
    const dbPath = this.configService.get<string>('DB_PATH',
      path.join(process.env.HOME || '', 'Documents/ComptabiliteFrance/database.sqlite')
    );

    const hasDatabase = fs.existsSync(dbPath);

    return {
      userId,
      hasDatabase,
      configured: !!(userId && hasDatabase),
      dbPath,
    };
  }

  private async executeEntreprisesList(_params: any) {
    const entreprises = await this.entreprisesService.findAll();
    return entreprises;
  }

  private async executeEntreprisesGet(params: { id: number }) {
    const entreprise = await this.entreprisesService.findOne(params.id);
    return entreprise;
  }

  private async executeEntreprisesCreate(params: any) {
    const entreprise = await this.entreprisesService.create(params);
    return entreprise;
  }

  private async executeExercicesList(params: { entrepriseId?: number }) {
    if (params.entrepriseId) {
      return await this.exercicesService.findByEntreprise(params.entrepriseId);
    }
    return await this.exercicesService.findAll();
  }

  private async executeExercicesCreate(params: any) {
    return await this.exercicesService.create(params);
  }

  private async executeExercicesUpdate(params: { id: number; data: any }) {
    return await this.exercicesService.update(params.id, params.data);
  }

  private async executeJournauxList(params: { entrepriseId: number }) {
    return await this.journauxService.findByEntreprise(params.entrepriseId);
  }

  private async executeJournauxGet(params: { id: number }) {
    return await this.journauxService.findOne(params.id);
  }

  private async executeJournauxCreate(params: any) {
    return await this.journauxService.create(params);
  }

  private async executeJournauxUpdate(params: { id: number; data: any }) {
    return await this.journauxService.update(params.id, params.data);
  }

  private async executeJournauxDelete(params: { id: number }) {
    await this.journauxService.remove(params.id);
    return { message: 'Journal supprimé avec succès' };
  }

  private async executeEcrituresList(params: {
    entrepriseId?: number;
    exerciceId?: number;
    journalId?: number;
    dateDebut?: string;
    dateFin?: string;
    limit?: number;
  }) {
    // Récupérer la première entreprise par défaut si non fournie
    if (!params.entrepriseId) {
      const entreprises = await this.entreprisesService.findAll();
      if (entreprises.length === 0) {
        return [];
      }
      params.entrepriseId = entreprises[0].id;
    }

    const ecritures = await this.ecrituresService.findAll(
      params.entrepriseId,
      params.exerciceId,
      params.journalId,
      params.dateDebut,
      params.dateFin,
    );

    let filtered = ecritures;
    if (params.limit) {
      filtered = filtered.slice(0, params.limit);
    }

    return filtered;
  }

  private async executeEcrituresGet(params: { id: number }) {
    const ecriture = await this.ecrituresService.findOne(params.id);
    if (!ecriture) {
      throw new Error(`Écriture ${params.id} non trouvée`);
    }
    return ecriture;
  }

  private async executeEcrituresCreate(params: any) {
    const ecriture = await this.ecrituresService.create(params);
    return ecriture;
  }

  private async executeEcrituresUpdate(params: { id: number; [key: string]: any }) {
    const { id, ...data } = params;
    const ecriture = await this.ecrituresService.update(id, data as any);
    return ecriture;
  }

  private async executeEcrituresDelete(params: { id: number }) {
    await this.ecrituresService.delete(params.id);
    return { message: 'Écriture supprimée avec succès' };
  }

  private async executeComptesList(params: { entrepriseId?: number }) {
    // Récupérer la première entreprise par défaut si non fournie
    if (!params.entrepriseId) {
      const entreprises = await this.entreprisesService.findAll();
      if (entreprises.length === 0) {
        return [];
      }
      params.entrepriseId = entreprises[0].id;
    }

    return await this.comptesService.findAll(params.entrepriseId);
  }

  private async executeComptesSearch(params: {
    entrepriseId?: number;
    term: string;
  }) {
    // Récupérer la première entreprise par défaut si non fournie
    if (!params.entrepriseId) {
      const entreprises = await this.entreprisesService.findAll();
      if (entreprises.length === 0) {
        return [];
      }
      params.entrepriseId = entreprises[0].id;
    }

    return await this.comptesService.search(params.entrepriseId, params.term);
  }

  private async executeComptesCreate(params: any) {
    return await this.comptesService.findOrCreate(
      params.entreprise_id,
      params.numero_compte,
      params.libelle
    );
  }

  private async executeComptesUpdate(params: { id: number; data: any }) {
    return await this.comptesService.update(params.id, params.data);
  }

  private async executeComptesFusionner(params: {
    entreprise_id: number;
    comptes_source: string[];
    compte_destination: string;
  }) {
    return await this.comptesService.fusionner(
      params.entreprise_id,
      params.comptes_source,
      params.compte_destination,
    );
  }

  private async executeTauxTvaList(params: { entrepriseId: number }) {
    return await this.tauxTvaService.findByEntreprise(params.entrepriseId);
  }

  private async executeBalanceGet(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
    inclure_comptes_vides?: boolean;
  }) {
    return await this.balanceService.calculerBalance(params);
  }

  private async executeBilanGet(params: {
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
    comparatif?: boolean;
    exercice_id_n_1?: number;
    date_cloture_n_1?: string;
  }) {
    return await this.bilanService.calculerBilan(params);
  }

  private async executeBilanDetail(params: {
    code_poste: string;
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
  }) {
    return await this.bilanService.getDetailLigne(params);
  }

  private async executeBilanUpdateMapping(params: {
    code_poste: string;
    compte_debut: string;
    compte_fin: string;
  }) {
    return await this.bilanService.updateMapping(
      params.code_poste,
      params.compte_debut,
      params.compte_fin,
    );
  }

  private async executeCompteResultatGet(params: {
    entreprise_id: number;
    exercice_id: number;
    date_debut: string;
    date_fin: string;
    comparatif?: boolean;
    exercice_id_n_1?: number;
    date_debut_n_1?: string;
    date_fin_n_1?: string;
  }) {
    return await this.compteResultatService.calculerCompteResultat(params);
  }

  private async executeCompteResultatDetail(params: {
    code_poste: string;
    entreprise_id: number;
    exercice_id: number;
    date_debut: string;
    date_fin: string;
  }) {
    return await this.compteResultatService.getDetailLigne(params);
  }

  private async executeBalanceProgressiveGet(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
    inclure_comptes_vides?: boolean;
  }) {
    return await this.balanceProgressiveService.calculerBalanceProgressive(params);
  }

  private async executeGrandLivreGet(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
  }) {
    return await this.grandLivreService.genererGrandLivre(params);
  }

  private async executeEtatsBalance(params: {
    entrepriseId?: number;
    exerciceId: number;
    dateFin?: string;
  }) {
    // Récupérer la première entreprise par défaut si non fournie
    if (!params.entrepriseId) {
      const entreprises = await this.entreprisesService.findAll();
      if (entreprises.length === 0) {
        return [];
      }
      params.entrepriseId = entreprises[0].id;
    }

    return await this.etatsService.calculateBalanceProgressive(
      params.dateFin || new Date().toISOString().split('T')[0],
      params.entrepriseId,
      params.exerciceId,
    );
  }

  private async executeEtatsGrandLivre(params: {
    compteNumero: string;
    dateFin: string;
    exerciceId: number;
  }) {
    return await this.etatsService.getMouvementsCompte(
      params.compteNumero,
      params.dateFin,
      params.exerciceId,
    );
  }

  private async executeFecImport(params: { content: string; exerciceId: number; entreprise_id?: number }) {
    // Récupérer l'entreprise_id depuis le premier exercice si non fourni
    let entrepriseId = params.entreprise_id;

    if (!entrepriseId) {
      const exercice = await this.exercicesService.findOne(params.exerciceId);
      if (!exercice) {
        throw new Error('Exercice non trouvé');
      }
      entrepriseId = exercice.entreprise_id;
    }

    return await this.fecService.importFEC(entrepriseId, params.exerciceId, params.content);
  }

  private async executeFacturesProchainNumero(params: { entrepriseId: number; exerciceId: number }) {
    const numero = await this.facturesService.getProchainNumero(params.entrepriseId, params.exerciceId);
    return { numero };
  }

  private async executeFacturesBalanceClients(params: {
    entrepriseId: number;
    exerciceId: number;
    mois: number;
    annee: number;
    typeJournal?: 'VE' | 'HA';
  }) {
    const balances = await this.facturesAutoService.getBalanceClients(
      params.entrepriseId,
      params.exerciceId,
      params.mois,
      params.annee,
      params.typeJournal || 'VE',
    );
    return { balances };
  }

  private async executeFacturesIncrementer(params: {
    entrepriseId: number;
    exerciceId: number;
    nbFactures: number;
  }) {
    await this.facturesService.incrementerNumero(
      params.entrepriseId,
      params.exerciceId,
      params.nbFactures,
    );
    return { success: true };
  }

  private async executeLibelleCompteMapsFindByEntreprise(params: { entreprise_id: number }) {
    return await this.libelleCompteMapService.findByEntreprise(params.entreprise_id);
  }

  private async executeLibelleCompteMapsUpsert(params: {
    entreprise_id: number;
    libelle: string;
    numero_compte: string;
  }) {
    return await this.libelleCompteMapService.upsert(
      params.entreprise_id,
      params.libelle,
      params.numero_compte,
    );
  }

  private async executeLibelleCompteMapsDelete(params: { id: number }) {
    await this.libelleCompteMapService.delete(params.id);
    return { success: true };
  }

  /**
   * Se déconnecter du serveur
   */
  disconnect() {
    if (this.socket) {
      this.logger.log('Déconnexion du serveur WebSocket...');
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Envoyer un ping au serveur
   */
  ping() {
    if (this.socket && this.socket.connected) {
      this.socket.emit('ping');
    }
  }

  /**
   * Vérifier si connecté
   */
  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}
