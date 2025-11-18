import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';

export interface LigneBalance {
  numero_compte: string;
  libelle: string;
  total_debit: number;
  total_credit: number;
  solde_debiteur: number;
  solde_crediteur: number;
}

@Injectable()
export class BalanceService {
  constructor(
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
    @InjectRepository(Compte)
    private compteRepository: Repository<Compte>,
  ) {}

  async calculerBalance(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
    inclure_comptes_vides?: boolean;
  }): Promise<LigneBalance[]> {
    const {
      entreprise_id,
      date_debut,
      date_fin,
      exercice_id,
      classes,
      compte_debut,
      compte_fin,
      inclure_comptes_vides,
    } = params;

    // Construction de la requête pour les lignes d'écriture
    let query = this.ligneEcritureRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.exercice', 'exercice')
      .where('exercice.entreprise_id = :entreprise_id', { entreprise_id });

    // Filtres de date
    if (date_debut) {
      query = query.andWhere('ecriture.date_ecriture >= :date_debut', {
        date_debut,
      });
    }
    if (date_fin) {
      query = query.andWhere('ecriture.date_ecriture <= :date_fin', {
        date_fin,
      });
    }

    // Filtre par exercice
    if (exercice_id) {
      query = query.andWhere('ecriture.exercice_id = :exercice_id', {
        exercice_id,
      });
    }

    // Filtre par classes
    if (classes && classes.length > 0) {
      const conditions = classes.map((c) => `ligne.numero_compte LIKE '${c}%'`).join(' OR ');
      query = query.andWhere(`(${conditions})`);
    }

    // Filtre par plage de comptes
    if (compte_debut) {
      query = query.andWhere('ligne.numero_compte >= :compte_debut', {
        compte_debut,
      });
    }
    if (compte_fin) {
      query = query.andWhere('ligne.numero_compte <= :compte_fin', {
        compte_fin,
      });
    }

    // Récupération des lignes
    const lignes = await query.getMany();

    // Agrégation par compte
    const totauxParCompte: {
      [key: string]: { libelle: string; debit: number; credit: number };
    } = {};

    for (const ligne of lignes) {
      if (!totauxParCompte[ligne.numero_compte]) {
        totauxParCompte[ligne.numero_compte] = {
          libelle: ligne.libelle_compte,
          debit: 0,
          credit: 0,
        };
      }
      totauxParCompte[ligne.numero_compte].debit += Number(ligne.debit);
      totauxParCompte[ligne.numero_compte].credit += Number(ligne.credit);
    }

    // Si inclure_comptes_vides, ajouter tous les comptes actifs
    if (inclure_comptes_vides) {
      let comptesQuery = this.compteRepository
        .createQueryBuilder('compte')
        .where('compte.entreprise_id = :entreprise_id', { entreprise_id })
        .andWhere('compte.actif = :actif', { actif: true });

      // Appliquer les mêmes filtres
      if (classes && classes.length > 0) {
        const conditions = classes.map((c) => `compte.numero_compte LIKE '${c}%'`).join(' OR ');
        comptesQuery = comptesQuery.andWhere(`(${conditions})`);
      }
      if (compte_debut) {
        comptesQuery = comptesQuery.andWhere('compte.numero_compte >= :compte_debut', {
          compte_debut,
        });
      }
      if (compte_fin) {
        comptesQuery = comptesQuery.andWhere('compte.numero_compte <= :compte_fin', {
          compte_fin,
        });
      }

      const comptes = await comptesQuery.getMany();

      for (const compte of comptes) {
        if (!totauxParCompte[compte.numero_compte]) {
          totauxParCompte[compte.numero_compte] = {
            libelle: compte.libelle,
            debit: 0,
            credit: 0,
          };
        }
      }
    }

    // Conversion en tableau de résultats
    const lignesBalance: LigneBalance[] = Object.entries(totauxParCompte).map(
      ([numero_compte, totaux]) => {
        const solde = totaux.debit - totaux.credit;
        return {
          numero_compte,
          libelle: totaux.libelle,
          total_debit: totaux.debit,
          total_credit: totaux.credit,
          solde_debiteur: solde > 0 ? solde : 0,
          solde_crediteur: solde < 0 ? Math.abs(solde) : 0,
        };
      },
    );

    // Tri par numéro de compte
    lignesBalance.sort((a, b) =>
      a.numero_compte.localeCompare(b.numero_compte),
    );

    return lignesBalance;
  }
}
