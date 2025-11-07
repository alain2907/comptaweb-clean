import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';

type BalanceRow = {
  account: string;
  label: string;
  debitCum: number;
  creditCum: number;
  balance: number;
  sense: 'Débiteur' | 'Créditeur' | 'Nul';
};

@Injectable()
export class EtatsService {
  constructor(
    @InjectRepository(LigneEcriture)
    private readonly lignesRepository: Repository<LigneEcriture>,
  ) {}

  private monthEnd(ym: string): string {
    // ym = "YYYY-MM" → "YYYY-MM-31" (dernier jour du mois)
    const [y, m] = ym.split('-').map(Number);
    // Date(year, month+1, 0) donne le dernier jour du mois "month" (car months sont 0-indexés)
    // Ex: "2025-07" → Date(2025, 8, 0) = 31 juillet 2025
    const d = new Date(y, m + 1, 0);
    return d.toISOString().slice(0, 10);
  }

  async calculateBalanceProgressive(
    to: string,
    entrepriseId: number,
    exerciceId: number,
    compteDebut?: string,
    compteFin?: string,
    classe?: string,
  ) {
    const toDate = this.monthEnd(to);

    // Récupérer toutes les lignes d'écritures jusqu'à la date
    const query = this.lignesRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .where('ecriture.exercice_id = :exerciceId', { exerciceId })
      .andWhere('ecriture.date_ecriture <= :toDate', { toDate });

    // Filtre par classe (1er chiffre du compte)
    if (classe) {
      query.andWhere('ligne.numero_compte LIKE :classe', {
        classe: `${classe}%`,
      });
    }

    // Filtre par plage de comptes
    if (compteDebut) {
      query.andWhere('ligne.numero_compte >= :compteDebut', { compteDebut });
    }
    if (compteFin) {
      query.andWhere('ligne.numero_compte <= :compteFin', { compteFin });
    }

    const lignes = await query
      .orderBy('ecriture.date_ecriture', 'ASC')
      .getMany();

    // Grouper par compte
    const map = new Map<
      string,
      { label: string; debit: number; credit: number }
    >();

    for (const ligne of lignes) {
      const accountNum = ligne.numero_compte;
      const cur = map.get(accountNum) ?? {
        label: ligne.libelle_compte || '',
        debit: 0,
        credit: 0,
      };
      cur.debit += Number(ligne.debit) || 0;
      cur.credit += Number(ligne.credit) || 0;
      if (!cur.label && ligne.libelle_compte) {
        cur.label = ligne.libelle_compte;
      }
      map.set(accountNum, cur);
    }

    // Créer les lignes
    const rows: BalanceRow[] = Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([account, v]) => {
        const balance = v.debit - v.credit;
        const sense =
          balance === 0 ? 'Nul' : balance > 0 ? 'Débiteur' : 'Créditeur';
        return {
          account,
          label: v.label,
          debitCum: Number(v.debit.toFixed(2)),
          creditCum: Number(v.credit.toFixed(2)),
          balance: Number(balance.toFixed(2)),
          sense,
        };
      });

    // Totaux
    const totals = rows.reduce(
      (acc, r) => {
        acc.debitCum += r.debitCum;
        acc.creditCum += r.creditCum;
        return acc;
      },
      { debitCum: 0, creditCum: 0 },
    );

    const diff = Number((totals.debitCum - totals.creditCum).toFixed(2));

    return {
      period: to,
      rows,
      totals: { ...totals, diff },
    };
  }

  async getMouvementsCompte(compte: string, to: string, exerciceId: number) {
    const toDate = this.monthEnd(to);

    // Récupérer toutes les lignes pour ce compte jusqu'à la date
    const lignes = await this.lignesRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .addSelect([
        'ecriture.id',
        'ecriture.date_ecriture',
        'ecriture.libelle',
        'ecriture.numero_piece',
      ])
      .innerJoin('ecriture.journal', 'journal')
      .addSelect(['journal.code', 'journal.libelle'])
      .where('ecriture.exercice_id = :exerciceId', { exerciceId })
      .andWhere('ligne.numero_compte = :compte', { compte })
      .andWhere('ecriture.date_ecriture <= :toDate', { toDate })
      .orderBy('ecriture.date_ecriture', 'ASC')
      .getMany();

    let soldeProgressif = 0;
    const mouvements = lignes.map((ligne) => {
      const debit = Number(ligne.debit) || 0;
      const credit = Number(ligne.credit) || 0;
      soldeProgressif += debit - credit;

      return {
        date: ligne.ecriture.date_ecriture,
        journal: ligne.ecriture.journal.code,
        piece: ligne.ecriture.numero_piece || '',
        libelle: ligne.ecriture.libelle,
        debit: Number(debit.toFixed(2)),
        credit: Number(credit.toFixed(2)),
        solde: Number(soldeProgressif.toFixed(2)),
      };
    });

    return {
      compte,
      label: lignes[0]?.libelle_compte || '',
      mouvements,
      solde: Number(soldeProgressif.toFixed(2)),
    };
  }
}
