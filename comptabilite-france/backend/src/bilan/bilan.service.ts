import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BilanMapping } from './bilan-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';

export interface LigneBilan {
  section: string;
  ligne_libelle: string;
  code_poste: string;
  niveau: number;
  montant_n: number;
  montant_n_1?: number;
  ordre_affichage: number;
}

export interface ResultatBilan {
  actif: LigneBilan[];
  passif: LigneBilan[];
  total_actif: number;
  total_passif: number;
  equilibre: boolean;
}

export interface DetailCompte {
  numero_compte: string;
  libelle: string;
  solde: number;
}

export interface DetailLigneBilan {
  ligne_libelle: string;
  code_poste: string;
  comptes: DetailCompte[];
  total: number;
}

@Injectable()
export class BilanService {
  constructor(
    @InjectRepository(BilanMapping)
    private bilanMappingRepository: Repository<BilanMapping>,
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
  ) {}

  async calculerBilan(params: {
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
    comparatif?: boolean;
    exercice_id_n_1?: number;
    date_cloture_n_1?: string;
  }): Promise<ResultatBilan> {
    const {
      entreprise_id,
      exercice_id,
      date_cloture,
      comparatif,
      exercice_id_n_1,
      date_cloture_n_1,
    } = params;

    // Récupérer le mapping du bilan
    const mappings = await this.bilanMappingRepository.find({
      where: { actif: true },
      order: { ordre_affichage: 'ASC' },
    });

    // Calculer la balance pour l'année N
    const balanceN = await this.calculerBalanceParCompte(
      entreprise_id,
      exercice_id,
      date_cloture,
    );

    // Calculer la balance pour l'année N-1 si comparatif
    let balanceN1: Map<string, number> | undefined;
    if (comparatif && exercice_id_n_1 && date_cloture_n_1) {
      balanceN1 = await this.calculerBalanceParCompte(
        entreprise_id,
        exercice_id_n_1,
        date_cloture_n_1,
      );
    }

    // Construire les lignes du bilan
    const lignes: LigneBilan[] = [];

    for (const mapping of mappings) {
      const montant_n = this.calculerMontantLigne(mapping, balanceN);
      const montant_n_1 = balanceN1
        ? this.calculerMontantLigne(mapping, balanceN1)
        : undefined;

      lignes.push({
        section: mapping.section,
        ligne_libelle: mapping.ligne_libelle,
        code_poste: mapping.code_poste || '',
        niveau: mapping.niveau,
        montant_n,
        montant_n_1,
        ordre_affichage: mapping.ordre_affichage,
      });
    }

    // Séparer actif et passif
    const actif = lignes.filter((l) => l.section === 'ACTIF');
    const passif = lignes.filter((l) => l.section === 'PASSIF');

    // Calculer les totaux (uniquement les lignes de niveau 1 ou 2 qui sont des totaux)
    const total_actif = actif
      .filter((l) => l.niveau === 3) // Sommer uniquement les lignes détaillées
      .reduce((sum, l) => sum + l.montant_n, 0);

    const total_passif = passif
      .filter((l) => l.niveau === 3)
      .reduce((sum, l) => sum + l.montant_n, 0);

    const equilibre = Math.abs(total_actif - total_passif) < 0.01;

    return {
      actif,
      passif,
      total_actif,
      total_passif,
      equilibre,
    };
  }

  private async calculerBalanceParCompte(
    entreprise_id: number,
    exercice_id: number,
    date_cloture: string,
  ): Promise<Map<string, number>> {
    // Récupérer toutes les lignes d'écriture jusqu'à la date de clôture
    const lignes = await this.ligneEcritureRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.exercice', 'exercice')
      .where('exercice.entreprise_id = :entreprise_id', { entreprise_id })
      .andWhere('ecriture.exercice_id = :exercice_id', { exercice_id })
      .andWhere('ecriture.date_ecriture <= :date_cloture', { date_cloture })
      .getMany();

    // Calculer le solde par compte
    const balance = new Map<string, number>();

    for (const ligne of lignes) {
      const solde = balance.get(ligne.numero_compte) || 0;
      balance.set(
        ligne.numero_compte,
        solde + Number(ligne.debit) - Number(ligne.credit),
      );
    }

    return balance;
  }

  private calculerMontantLigne(
    mapping: BilanMapping,
    balance: Map<string, number>,
  ): number {
    let montant = 0;

    // Parcourir la balance et additionner les comptes correspondants
    for (const [compte, solde] of balance.entries()) {
      let correspondance = false;

      // Vérifier la plage de comptes
      if (mapping.compte_debut && mapping.compte_fin) {
        if (
          compte >= mapping.compte_debut &&
          compte <= mapping.compte_fin
        ) {
          correspondance = true;
        }
      }

      // Vérifier les comptes spécifiques
      if (mapping.comptes_specifiques) {
        try {
          const comptesSpec = JSON.parse(mapping.comptes_specifiques);
          if (Array.isArray(comptesSpec) && comptesSpec.includes(compte)) {
            correspondance = true;
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }

      if (correspondance) {
        // Pour l'actif, on prend les soldes débiteurs (positifs)
        // Pour le passif, on prend les soldes créditeurs (négatifs) en valeur absolue
        if (mapping.section === 'ACTIF') {
          montant += solde > 0 ? solde : 0;
        } else if (mapping.section === 'PASSIF') {
          montant += solde < 0 ? Math.abs(solde) : 0;
        }
      }
    }

    return montant;
  }

  /**
   * Obtenir le détail des comptes pour une ligne spécifique du bilan
   */
  async getDetailLigne(params: {
    code_poste: string;
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
  }): Promise<DetailLigneBilan> {
    // Récupérer le mapping de la ligne
    const mapping = await this.bilanMappingRepository.findOne({
      where: { code_poste: params.code_poste },
    });

    if (!mapping) {
      throw new Error(`Ligne bilan non trouvée: ${params.code_poste}`);
    }

    // Calculer la balance par compte
    const balance = await this.calculerBalanceParCompte(
      params.entreprise_id,
      params.exercice_id,
      params.date_cloture,
    );

    // Récupérer les comptes concernés par cette ligne
    const comptes: DetailCompte[] = [];
    let total = 0;

    // Récupérer les libellés des comptes depuis la table comptes
    const comptesRepository = this.ligneEcritureRepository.manager.getRepository('comptes');

    for (const [numeroCompte, solde] of balance.entries()) {
      let correspondance = false;

      // Vérifier la plage de comptes
      if (mapping.compte_debut && mapping.compte_fin) {
        if (
          numeroCompte >= mapping.compte_debut &&
          numeroCompte <= mapping.compte_fin
        ) {
          correspondance = true;
        }
      }

      // Vérifier les comptes spécifiques
      if (mapping.comptes_specifiques) {
        try {
          const comptesSpec = JSON.parse(mapping.comptes_specifiques);
          if (Array.isArray(comptesSpec) && comptesSpec.includes(numeroCompte)) {
            correspondance = true;
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }

      if (correspondance) {
        // Calculer le montant selon la section
        let montant = 0;
        if (mapping.section === 'ACTIF') {
          montant = solde > 0 ? solde : 0;
        } else if (mapping.section === 'PASSIF') {
          montant = solde < 0 ? Math.abs(solde) : 0;
        }

        if (montant !== 0) {
          // Récupérer le libellé du compte
          const compte = await comptesRepository.findOne({
            where: { numero_compte: numeroCompte },
          });

          comptes.push({
            numero_compte: numeroCompte,
            libelle: compte?.libelle || '',
            solde: montant,
          });

          total += montant;
        }
      }
    }

    // Trier les comptes par numéro
    comptes.sort((a, b) => a.numero_compte.localeCompare(b.numero_compte));

    return {
      ligne_libelle: mapping.ligne_libelle,
      code_poste: mapping.code_poste || '',
      comptes,
      total,
    };
  }
}
