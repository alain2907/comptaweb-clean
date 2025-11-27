import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ClientGateway } from '../gateway/client.gateway';
import { GatewayService } from '../gateway/gateway.service';

/**
 * ProxyController - Relaye les requêtes HTTP vers le backend local via WebSocket
 *
 * Architecture:
 * Frontend → Koyeb (ce controller) → WebSocket → Backend Local → SQLite
 *
 * Pattern:
 * 1. Frontend appelle GET /proxy/entreprises
 * 2. ProxyController envoie commande 'entreprises:list' via WebSocket
 * 3. Backend local exécute la requête SQL et renvoie le résultat
 * 4. ProxyController renvoie le résultat au frontend
 */
@Controller('proxy')
export class ProxyController {
  constructor(
    private readonly clientGateway: ClientGateway,
    private readonly gatewayService: GatewayService,
  ) {}

  /**
   * Health check - Vérifie la connexion WebSocket
   */
  @Get('health')
  getHealth() {
    const clients = this.gatewayService.getConnectedClients();
    return {
      ok: true,
      wsConnected: clients.length > 0,
      connectedClients: clients.length,
      clients: clients.map((c) => ({
        userId: c.userId,
        machineKey: c.machineKey,
        connectedAt: c.connectedAt,
      })),
    };
  }

  /**
   * Backend Status - Vérifie l'état du backend local pour un utilisateur
   * Utilisé par le dashboard pour afficher les 3 états (install/configure/ready)
   */
  @Get('backend/status')
  async getBackendStatus(@Query('userId') userId: string) {
    if (!userId) {
      throw new HttpException(
        'userId requis',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Vérifier si un client est connecté pour cet userId
    const clients = this.gatewayService.getClientsByUserId(userId);

    if (clients.length === 0) {
      // Aucun backend connecté
      return {
        connected: false,
        machines: [],
      };
    }

    // Demander le statut au backend local via WebSocket
    try {
      const socketId = clients[0]; // Prendre le premier client (si multi-machines, adapter)
      const backendStatus = await this.clientGateway.sendCommand(
        socketId,
        'status',
        {},
      );

      return {
        connected: true,
        machines: [
          {
            machineKey: this.gatewayService.getConnectedClients()
              .find(c => c.socketId === socketId)?.machineKey || 'unknown',
            online: true,
            ...backendStatus,
          },
        ],
      };
    } catch (error) {
      // Backend connecté mais ne répond pas à la commande status
      return {
        connected: true,
        machines: [
          {
            machineKey: this.gatewayService.getConnectedClients()
              .find(c => c.socketId === clients[0])?.machineKey || 'unknown',
            online: true,
            hasDatabase: false,
            error: error.message,
          },
        ],
      };
    }
  }

  /**
   * Helper - Obtenir le socketId du premier client connecté pour un userId
   * Si aucun client n'est trouvé pour ce userId, utilise le premier client disponible
   * (utile pour le mode développement où le backend local n'a pas d'userId spécifique)
   */
  private getClientSocket(userId: string): string {
    let clients = this.gatewayService.getClientsByUserId(userId);

    // Fallback: si aucun client trouvé pour ce userId, utiliser n'importe quel client connecté
    if (clients.length === 0) {
      const allClients = this.gatewayService.getConnectedClients();
      if (allClients.length > 0) {
        return allClients[0].socketId;
      }

      throw new HttpException(
        `Backend local non connecté pour l'utilisateur ${userId}`,
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    return clients[0];
  }

  /**
   * Helper - Envoyer une commande au backend local
   */
  private async sendCommand<T = any>(
    userId: string,
    command: string,
    params: any = {},
  ): Promise<T> {
    const socketId = this.getClientSocket(userId);
    try {
      return await this.clientGateway.sendCommand(socketId, command, params);
    } catch (error) {
      throw new HttpException(
        `Erreur backend local: ${error.message}`,
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  // ==========================================
  // ENTREPRISES
  // ==========================================

  @Get('entreprises')
  async getEntreprises(@Query('userId') userId: string) {
    return this.sendCommand(userId, 'entreprises:list', {});
  }

  @Get('entreprises/:id')
  async getEntreprise(
    @Query('userId') userId: string,
    @Param('id') id: string,
  ) {
    return this.sendCommand(userId, 'entreprises:get', { id: +id });
  }

  @Post('entreprises')
  async createEntreprise(@Query('userId') userId: string, @Body() dto: any) {
    return this.sendCommand(userId, 'entreprises:create', dto);
  }

  // ==========================================
  // EXERCICES
  // ==========================================

  @Get('exercices')
  async getExercices(
    @Query('userId') userId: string,
    @Query('entrepriseId') entrepriseId?: string,
  ) {
    return this.sendCommand(userId, 'exercices:list', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
    });
  }

  @Get('exercices/entreprise/:entrepriseId')
  async getExercicesByEntreprise(
    @Query('userId') userId: string,
    @Param('entrepriseId') entrepriseId: string,
  ) {
    return this.sendCommand(userId, 'exercices:list', {
      entrepriseId: +entrepriseId,
    });
  }

  @Post('exercices')
  async createExercice(@Query('userId') userId: string, @Body() dto: any) {
    return this.sendCommand(userId, 'exercices:create', dto);
  }

  @Patch('exercices/:id')
  async updateExercice(
    @Query('userId') userId: string,
    @Param('id') id: string,
    @Body() dto: any,
  ) {
    return this.sendCommand(userId, 'exercices:update', {
      id: +id,
      data: dto,
    });
  }

  // ==========================================
  // ÉCRITURES
  // ==========================================

  @Get('ecritures')
  async getEcritures(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId?: string,
    @Query('exercice_id') exerciceId?: string,
    @Query('journalId') journalId?: string,
    @Query('journal_id') journalIdAlt?: string,
    @Query('dateDebut') dateDebut?: string,
    @Query('dateFin') dateFin?: string,
    @Query('limit') limit = '100',
  ) {
    return this.sendCommand(userId, 'ecritures:list', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
      exerciceId: exerciceId ? +exerciceId : undefined,
      journalId: journalId ? +journalId : (journalIdAlt ? +journalIdAlt : undefined),
      dateDebut,
      dateFin,
      limit: +limit,
    });
  }

  @Get('ecritures/:id')
  async getEcriture(
    @Query('userId') userId: string,
    @Param('id') id: string,
  ) {
    return this.sendCommand(userId, 'ecritures:get', { id: +id });
  }

  @Post('ecritures')
  async createEcriture(@Query('userId') userId: string, @Body() dto: any) {
    return this.sendCommand(userId, 'ecritures:create', dto);
  }

  @Patch('ecritures/:id')
  async updateEcriture(
    @Query('userId') userId: string,
    @Param('id') id: string,
    @Body() dto: any
  ) {
    return this.sendCommand(userId, 'ecritures:update', { id: +id, ...dto });
  }

  @Delete('ecritures/:id')
  async deleteEcriture(
    @Query('userId') userId: string,
    @Param('id') id: string
  ) {
    return this.sendCommand(userId, 'ecritures:delete', { id: +id });
  }

  // ==========================================
  // COMPTES
  // ==========================================

  @Get('comptes')
  async getComptes(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId?: string,
    @Query('exercice_id') exerciceId?: string,
  ) {
    return this.sendCommand(userId, 'comptes:list', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
      exerciceId: exerciceId ? +exerciceId : undefined,
    });
  }

  @Get('comptes/search')
  async searchComptes(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId?: string,
    @Query('q') term?: string,
    @Query('exercice_id') exerciceId?: string,
  ) {
    return this.sendCommand(userId, 'comptes:search', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
      term,
      exerciceId: exerciceId ? +exerciceId : undefined,
    });
  }

  @Post('comptes/fusionner')
  async fusionnerComptes(@Query('userId') userId: string, @Body() dto: any) {
    return this.sendCommand(userId, 'comptes:fusionner', dto);
  }

  @Post('comptes')
  async createCompte(@Query('userId') userId: string, @Body() dto: any) {
    return this.sendCommand(userId, 'comptes:create', dto);
  }

  @Patch('comptes/:id')
  async updateCompte(
    @Query('userId') userId: string,
    @Param('id') id: string,
    @Body() dto: any,
  ) {
    return this.sendCommand(userId, 'comptes:update', {
      id: +id,
      data: dto,
    });
  }

  // ==========================================
  // TAUX TVA
  // ==========================================

  @Get('taux-tva')
  async getTauxTva(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId?: string,
  ) {
    return this.sendCommand(userId, 'taux-tva:list', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
    });
  }

  // ==========================================
  // JOURNAUX
  // ==========================================

  @Get('journaux')
  async getJournaux(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId?: string,
  ) {
    return this.sendCommand(userId, 'journaux:list', {
      entrepriseId: entrepriseId ? +entrepriseId : undefined,
    });
  }

  // ==========================================
  // BALANCE COMPTABLE
  // ==========================================

  @Get('balance')
  async getBalanceComptable(
    @Query('userId') userId: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('date_debut') date_debut?: string,
    @Query('date_fin') date_fin?: string,
    @Query('exercice_id') exercice_id?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compte_debut?: string,
    @Query('compte_fin') compte_fin?: string,
    @Query('inclure_comptes_vides') inclure_comptes_vides?: string,
  ) {
    return this.sendCommand(userId, 'balance:get', {
      entreprise_id: +entreprise_id,
      date_debut,
      date_fin,
      exercice_id: exercice_id ? +exercice_id : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut,
      compte_fin,
      inclure_comptes_vides: inclure_comptes_vides === 'true',
    });
  }

  @Get('bilan')
  async getBilanComptable(
    @Query('userId') userId: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('exercice_id') exercice_id: string,
    @Query('date_cloture') date_cloture: string,
    @Query('comparatif') comparatif?: string,
    @Query('exercice_id_n_1') exercice_id_n_1?: string,
    @Query('date_cloture_n_1') date_cloture_n_1?: string,
  ) {
    return this.sendCommand(userId, 'bilan:get', {
      entreprise_id: +entreprise_id,
      exercice_id: +exercice_id,
      date_cloture,
      comparatif: comparatif === 'true',
      exercice_id_n_1: exercice_id_n_1 ? +exercice_id_n_1 : undefined,
      date_cloture_n_1,
    });
  }

  @Get('bilan/detail')
  async getBilanDetail(
    @Query('userId') userId: string,
    @Query('code_poste') code_poste: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('exercice_id') exercice_id: string,
    @Query('date_cloture') date_cloture: string,
  ) {
    return this.sendCommand(userId, 'bilan:detail', {
      code_poste,
      entreprise_id: +entreprise_id,
      exercice_id: +exercice_id,
      date_cloture,
    });
  }

  @Put('bilan/mapping')
  async updateBilanMapping(
    @Query('userId') userId: string,
    @Body() dto: { code_poste: string; compte_debut: string; compte_fin: string },
  ) {
    return this.sendCommand(userId, 'bilan:updateMapping', dto);
  }

  @Get('balance-progressive')
  async getBalanceProgressive(
    @Query('userId') userId: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('date_debut') date_debut?: string,
    @Query('date_fin') date_fin?: string,
    @Query('exercice_id') exercice_id?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compte_debut?: string,
    @Query('compte_fin') compte_fin?: string,
    @Query('inclure_comptes_vides') inclure_comptes_vides?: string,
  ) {
    return this.sendCommand(userId, 'balance-progressive:get', {
      entreprise_id: +entreprise_id,
      date_debut,
      date_fin,
      exercice_id: exercice_id ? +exercice_id : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut,
      compte_fin,
      inclure_comptes_vides: inclure_comptes_vides === 'true',
    });
  }

  // ==========================================
  // GRAND LIVRE COMPTABLE
  // ==========================================

  @Get('grand-livre')
  async getGrandLivreComptable(
    @Query('userId') userId: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('date_debut') date_debut?: string,
    @Query('date_fin') date_fin?: string,
    @Query('exercice_id') exercice_id?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compte_debut?: string,
    @Query('compte_fin') compte_fin?: string,
  ) {
    return this.sendCommand(userId, 'grand-livre:get', {
      entreprise_id: +entreprise_id,
      date_debut,
      date_fin,
      exercice_id: exercice_id ? +exercice_id : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut,
      compte_fin,
    });
  }

  // ==========================================
  // ÉTATS (Balance, Grand Livre)
  // ==========================================

  @Get('etats/balance')
  async getBalance(
    @Query('userId') userId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('dateDebut') dateDebut?: string,
    @Query('dateFin') dateFin?: string,
  ) {
    return this.sendCommand(userId, 'etats:balance', {
      exerciceId: +exerciceId,
      dateDebut,
      dateFin,
    });
  }

  @Get('grand-livre')
  async getGrandLivreComplet(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId: string,
    @Query('date_debut') dateDebut?: string,
    @Query('date_fin') dateFin?: string,
    @Query('exercice_id') exerciceId?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compteDebut?: string,
    @Query('compte_fin') compteFin?: string,
  ) {
    return this.sendCommand(userId, 'grand-livre:get', {
      entreprise_id: +entrepriseId,
      date_debut: dateDebut,
      date_fin: dateFin,
      exercice_id: exerciceId ? +exerciceId : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut: compteDebut,
      compte_fin: compteFin,
    });
  }

  @Get('etats/grand-livre')
  async getGrandLivre(
    @Query('userId') userId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('compteNumero') compteNumero?: string,
  ) {
    return this.sendCommand(userId, 'etats:grand-livre', {
      exerciceId: +exerciceId,
      compteNumero,
    });
  }

  @Get('etats/balance-progressive')
  async getEtatsBalanceProgressive(
    @Query('userId') userId: string,
    @Query('to') to: string,
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('compteDebut') compteDebut?: string,
    @Query('compteFin') compteFin?: string,
    @Query('classe') classe?: string,
  ) {
    return this.sendCommand(userId, 'etats:balance-progressive', {
      to,
      entrepriseId: +entrepriseId,
      exerciceId: +exerciceId,
      compteDebut,
      compteFin,
      classe,
    });
  }

  @Get('etats/mouvements-compte')
  async getMouvementsCompte(
    @Query('userId') userId: string,
    @Query('compte') compte: string,
    @Query('to') to: string,
    @Query('exerciceId') exerciceId: string,
  ) {
    return this.sendCommand(userId, 'etats:mouvements-compte', {
      compte,
      to,
      exerciceId: +exerciceId,
    });
  }

  // ==========================================
  // COMPTE DE RÉSULTAT
  // ==========================================

  @Get('compte-resultat')
  async getCompteResultat(
    @Query('userId') userId: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('exercice_id') exercice_id: string,
    @Query('date_debut') date_debut: string,
    @Query('date_fin') date_fin: string,
    @Query('comparatif') comparatif?: string,
    @Query('exercice_id_n_1') exercice_id_n_1?: string,
    @Query('date_debut_n_1') date_debut_n_1?: string,
    @Query('date_fin_n_1') date_fin_n_1?: string,
  ) {
    return this.sendCommand(userId, 'compte-resultat:get', {
      entreprise_id: +entreprise_id,
      exercice_id: +exercice_id,
      date_debut,
      date_fin,
      comparatif: comparatif === 'true',
      exercice_id_n_1: exercice_id_n_1 ? +exercice_id_n_1 : undefined,
      date_debut_n_1: date_debut_n_1 || undefined,
      date_fin_n_1: date_fin_n_1 || undefined,
    });
  }

  @Get('compte-resultat/detail')
  async getCompteResultatDetail(
    @Query('userId') userId: string,
    @Query('code_poste') code_poste: string,
    @Query('entreprise_id') entreprise_id: string,
    @Query('exercice_id') exercice_id: string,
    @Query('date_debut') date_debut: string,
    @Query('date_fin') date_fin: string,
  ) {
    return this.sendCommand(userId, 'compte-resultat:detail', {
      code_poste,
      entreprise_id: +entreprise_id,
      exercice_id: +exercice_id,
      date_debut,
      date_fin,
    });
  }

  // ==========================================
  // FEC IMPORT
  // ==========================================

  @Post('fec/import')
  async importFEC(
    @Query('userId') userId: string,
    @Body() dto: { content: string; exerciceId: number },
  ) {
    return this.sendCommand(userId, 'fec:import', dto);
  }

  // ==========================================
  // FACTURES AUTO
  // ==========================================

  @Get('factures/prochain-numero')
  async getProchainNumero(
    @Query('userId') userId: string,
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
  ) {
    return this.sendCommand(userId, 'factures:prochain-numero', {
      entrepriseId: +entrepriseId,
      exerciceId: +exerciceId,
    });
  }

  @Get('factures/balance-clients')
  async getBalanceClients(
    @Query('userId') userId: string,
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('mois') mois: string,
    @Query('annee') annee: string,
    @Query('typeJournal') typeJournal?: 'VE' | 'HA',
  ) {
    return this.sendCommand(userId, 'factures:balance-clients', {
      entrepriseId: +entrepriseId,
      exerciceId: +exerciceId,
      mois: +mois,
      annee: +annee,
      typeJournal: typeJournal || 'VE',
    });
  }

  @Post('factures/incrementer')
  async incrementerNumero(
    @Query('userId') userId: string,
    @Body() dto: { entrepriseId: number; exerciceId: number; nbFactures: number },
  ) {
    return this.sendCommand(userId, 'factures:incrementer', dto);
  }

  // ==========================================
  // LIBELLE-COMPTE MAPS
  // ==========================================

  @Get('libelle-compte-maps')
  async getLibelleCompteMaps(
    @Query('userId') userId: string,
    @Query('entreprise_id') entrepriseId: string,
  ) {
    return this.sendCommand(userId, 'libelle-compte-maps:find', {
      entreprise_id: +entrepriseId,
    });
  }

  @Post('libelle-compte-maps')
  async upsertLibelleCompteMap(
    @Query('userId') userId: string,
    @Body() dto: { entreprise_id: number; libelle: string; numero_compte: string },
  ) {
    return this.sendCommand(userId, 'libelle-compte-maps:upsert', dto);
  }

  @Delete('libelle-compte-maps/:id')
  async deleteLibelleCompteMap(
    @Query('userId') userId: string,
    @Param('id') id: string,
  ) {
    return this.sendCommand(userId, 'libelle-compte-maps:delete', {
      id: +id,
    });
  }
}
