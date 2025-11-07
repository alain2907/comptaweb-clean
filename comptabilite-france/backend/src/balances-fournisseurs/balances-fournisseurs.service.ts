import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Exercice } from '../exercices/exercice.entity';

export interface BalanceFournisseur {
  compteFournisseur: string;
  mois: number;
  annee: number;
  debit: number;
  credit: number;
  solde: number;
}

export interface BalanceMensuelle {
  periode: string;
  mois: number;
  debit: number;
  credit: number;
  solde: number;
}

@Injectable()
export class BalancesFournisseursService {
  constructor(
    @InjectRepository(LigneEcriture)
    private lignesRepository: Repository<LigneEcriture>,
    @InjectRepository(Exercice)
    private exercicesRepository: Repository<Exercice>,
  ) {}

  async calculerBalances(
    entrepriseId: number,
    exerciceId: number,
    mois?: number,
    annee?: number,
  ): Promise<BalanceFournisseur[]> {
    // Construire la requête de base
    let query = this.lignesRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.journal', 'journal')
      .where('journal.entreprise_id = :entrepriseId', { entrepriseId })
      .andWhere('ecriture.exercice_id = :exerciceId', { exerciceId })
      .andWhere('ligne.numero_compte LIKE :compte', { compte: '401%' });

    // Si mois et année sont spécifiés, filtrer par période
    if (mois !== undefined && annee !== undefined) {
      const dateDebut = new Date(annee, mois - 1, 1);
      const dateFin = new Date(annee, mois, 0);
      query = query
        .andWhere('ecriture.date_ecriture >= :dateDebut', { dateDebut })
        .andWhere('ecriture.date_ecriture <= :dateFin', { dateFin });
    }

    const lignes = await query
      .select([
        'ligne.numero_compte as compte',
        'SUM(ligne.debit) as total_debit',
        'SUM(ligne.credit) as total_credit',
      ])
      .groupBy('ligne.numero_compte')
      .getRawMany();

    // Créer les balances
    return lignes.map((ligne) => {
      const debit = parseFloat(ligne.total_debit) || 0;
      const credit = parseFloat(ligne.total_credit) || 0;
      const solde = debit - credit;

      return {
        compteFournisseur: ligne.compte,
        mois: mois || 0,
        annee: annee || 0,
        debit,
        credit,
        solde,
      };
    });
  }

  async getFournisseursDebiteurs(
    entrepriseId: number,
    exerciceId: number,
    mois?: number,
    annee?: number,
  ): Promise<BalanceFournisseur[]> {
    const balances = await this.calculerBalances(
      entrepriseId,
      exerciceId,
      mois,
      annee,
    );
    return balances.filter((b) => b.solde > 0);
  }

  async getBalancesMensuelles(
    entrepriseId: number,
    exerciceId: number,
    compteFournisseur: string,
  ): Promise<BalanceMensuelle[]> {
    // Récupérer l'exercice pour connaître les dates
    const exercice = await this.exercicesRepository.findOne({
      where: { id: exerciceId },
    });

    if (!exercice) {
      throw new Error('Exercice non trouvé');
    }

    const dateDebut = new Date(exercice.date_debut);
    const dateFin = new Date(exercice.date_fin);

    // Calculer le nombre de mois dans l'exercice
    const moisDebut = dateDebut.getMonth();
    const anneeDebut = dateDebut.getFullYear();
    const moisFin = dateFin.getMonth();
    const anneeFin = dateFin.getFullYear();

    const balances: BalanceMensuelle[] = [];

    // Pour chaque mois, calculer la balance cumulée depuis le début de l'exercice
    let currentDate = new Date(anneeDebut, moisDebut, 1);
    const endDate = new Date(anneeFin, moisFin, 1);

    while (currentDate <= endDate) {
      const moisCourant = currentDate.getMonth() + 1;
      const anneeCourante = currentDate.getFullYear();
      const dateLimite = new Date(
        anneeCourante,
        currentDate.getMonth() + 1,
        0,
        23,
        59,
        59,
        999,
      ); // Dernier jour du mois à 23:59:59.999

      // Calculer la balance cumulée depuis le début de l'exercice jusqu'à la fin de ce mois
      const lignes = await this.lignesRepository
        .createQueryBuilder('ligne')
        .innerJoin('ligne.ecriture', 'ecriture')
        .innerJoin('ecriture.journal', 'journal')
        .where('journal.entreprise_id = :entrepriseId', { entrepriseId })
        .andWhere('ecriture.exercice_id = :exerciceId', { exerciceId })
        .andWhere('ligne.numero_compte = :compte', {
          compte: compteFournisseur,
        })
        .andWhere('ecriture.date_ecriture >= :dateDebut', { dateDebut })
        .andWhere('ecriture.date_ecriture <= :dateLimite', { dateLimite })
        .select([
          'SUM(ligne.debit) as total_debit',
          'SUM(ligne.credit) as total_credit',
        ])
        .getRawOne();

      const debit = parseFloat(lignes?.total_debit) || 0;
      const credit = parseFloat(lignes?.total_credit) || 0;
      const solde = debit - credit;

      // Générer le label de période
      const moisNom = [
        'Jan',
        'Fév',
        'Mar',
        'Avr',
        'Mai',
        'Juin',
        'Juil',
        'Août',
        'Sep',
        'Oct',
        'Nov',
        'Déc',
      ];
      const moisDebutNom = moisNom[moisDebut];
      const moisCourantNom = moisNom[currentDate.getMonth()];

      const periode =
        currentDate.getMonth() === moisDebut
          ? `${moisCourantNom}`
          : `${moisDebutNom} - ${moisCourantNom}`;

      balances.push({
        periode,
        mois: moisCourant,
        debit,
        credit,
        solde,
      });

      // Passer au mois suivant
      currentDate.setMonth(currentDate.getMonth() + 1);
    }

    return balances;
  }
}
