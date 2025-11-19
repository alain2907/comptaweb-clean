import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';

export interface Periode {
  label: string; // "Jan 2025", "Fév 2025", etc.
  start: string; // "2025-01-01"
  end: string;   // "2025-01-31"
}

export interface LigneBalanceProgressive {
  numero_compte: string;
  libelle: string;
  soldes_par_periode: number[]; // Un solde cumulé par période
  solde_total: number; // Solde à la fin de la dernière période
}

export interface BalanceProgressiveResult {
  periodes: Periode[];
  lignes: LigneBalanceProgressive[];
}

@Injectable()
export class BalanceProgressiveService {
  constructor(
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
    @InjectRepository(Compte)
    private compteRepository: Repository<Compte>,
  ) {}

  private genererPeriodes(dateDebut: string, dateFin: string): Periode[] {
    const periodes: Periode[] = [];
    const start = new Date(dateDebut);
    const end = new Date(dateFin);

    const moisFr = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

    let current = new Date(start);

    while (current <= end) {
      const annee = current.getFullYear();
      const mois = current.getMonth(); // 0-11

      // Premier jour du mois
      const premierJour = new Date(annee, mois, 1);
      // Dernier jour du mois
      const dernierJour = new Date(annee, mois + 1, 0);

      // Formatter les dates en YYYY-MM-DD
      const startStr = premierJour.toISOString().split('T')[0];
      const endStr = dernierJour.toISOString().split('T')[0];

      periodes.push({
        label: `${moisFr[mois]} ${annee}`,
        start: startStr,
        end: endStr,
      });

      // Passer au mois suivant
      current = new Date(annee, mois + 1, 1);
    }

    return periodes;
  }

  async calculerBalanceProgressive(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
    inclure_comptes_vides?: boolean;
  }): Promise<BalanceProgressiveResult> {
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

    // Générer les périodes (tous les mois entre date_debut et date_fin)
    const periodes = this.genererPeriodes(
      date_debut || '2025-01-01',
      date_fin || '2025-12-31'
    );

    // Pour chaque période, calculer le solde cumulé depuis le début de l'exercice
    const comptesData: {
      [numero_compte: string]: {
        libelle: string;
        soldes: number[]; // Un solde par période
      };
    } = {};

    for (let i = 0; i < periodes.length; i++) {
      const periode = periodes[i];

      // Calculer le solde cumulé depuis le début jusqu'à la fin de cette période
      let query = this.ligneEcritureRepository
        .createQueryBuilder('ligne')
        .innerJoin('ligne.ecriture', 'ecriture')
        .innerJoin('ecriture.exercice', 'exercice')
        .where('exercice.entreprise_id = :entreprise_id', { entreprise_id })
        .andWhere('ecriture.date_ecriture <= :end_date', { end_date: periode.end });

      if (date_debut) {
        query = query.andWhere('ecriture.date_ecriture >= :start_date', {
          start_date: date_debut,
        });
      }

      if (exercice_id) {
        query = query.andWhere('ecriture.exercice_id = :exercice_id', {
          exercice_id,
        });
      }

      if (classes && classes.length > 0) {
        const conditions = classes
          .map((c) => `ligne.numero_compte LIKE '${c}%'`)
          .join(' OR ');
        query = query.andWhere(`(${conditions})`);
      }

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

      const lignes = await query.getMany();

      // Agréger par compte pour cette période
      const soldesComptes: { [key: string]: { libelle: string; solde: number } } = {};

      for (const ligne of lignes) {
        if (!soldesComptes[ligne.numero_compte]) {
          soldesComptes[ligne.numero_compte] = {
            libelle: ligne.libelle_compte,
            solde: 0,
          };
        }
        soldesComptes[ligne.numero_compte].solde += ligne.debit - ligne.credit;
      }

      // Stocker les soldes pour chaque compte
      for (const [numero_compte, data] of Object.entries(soldesComptes)) {
        if (!comptesData[numero_compte]) {
          comptesData[numero_compte] = {
            libelle: data.libelle,
            soldes: new Array(periodes.length).fill(0),
          };
        }
        comptesData[numero_compte].soldes[i] = data.solde;
      }
    }

    // Construction du résultat
    const lignes: LigneBalanceProgressive[] = [];

    for (const [numero_compte, data] of Object.entries(comptesData)) {
      const solde_total = data.soldes[data.soldes.length - 1] || 0;

      // Filtrer les comptes vides si nécessaire
      if (!inclure_comptes_vides) {
        const aTousZero = data.soldes.every(s => Math.abs(s) < 0.01);
        if (aTousZero) continue;
      }

      lignes.push({
        numero_compte,
        libelle: data.libelle,
        soldes_par_periode: data.soldes,
        solde_total,
      });
    }

    // Tri par numéro de compte
    lignes.sort((a, b) => a.numero_compte.localeCompare(b.numero_compte));

    return {
      periodes,
      lignes,
    };
  }
}
