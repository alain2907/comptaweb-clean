import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Compte } from '../comptes/compte.entity';

export interface ClientBalance {
  compteClient: string;
  nomClient: string;
  solde: number;
  tauxTVA: number;
  compteProduit: string;
  compteTVA: string;
}

@Injectable()
export class FacturesAutoService {
  constructor(
    @InjectRepository(LigneEcriture)
    private lignesRepository: Repository<LigneEcriture>,
    @InjectRepository(Compte)
    private comptesRepository: Repository<Compte>,
  ) {}

  async getBalanceClients(
    entrepriseId: number,
    exerciceId: number,
    mois: number,
    annee: number,
  ): Promise<ClientBalance[]> {
    // Calculer les dates de début et fin du mois
    const dateDebut = new Date(annee, mois - 1, 1);
    const dateFin = new Date(annee, mois, 0, 23, 59, 59, 999);

    // Récupérer tous les comptes clients (411 et 412)
    const comptesClients = await this.comptesRepository.find({
      where: [
        { entreprise_id: entrepriseId, numero_compte: Like('411%') },
        { entreprise_id: entrepriseId, numero_compte: Like('412%') },
      ],
    });

    const balances: ClientBalance[] = [];

    for (const compte of comptesClients) {
      // Calculer le solde cumulé jusqu'à la fin du mois
      const lignes = await this.lignesRepository
        .createQueryBuilder('ligne')
        .innerJoin('ligne.ecriture', 'ecriture')
        .innerJoin('ecriture.journal', 'journal')
        .where('journal.entreprise_id = :entrepriseId', { entrepriseId })
        .andWhere('ecriture.exercice_id = :exerciceId', { exerciceId })
        .andWhere('ligne.numero_compte = :numeroCompte', {
          numeroCompte: compte.numero_compte,
        })
        .andWhere('ecriture.date_ecriture >= :dateDebut', { dateDebut })
        .andWhere('ecriture.date_ecriture <= :dateFin', { dateFin })
        .select([
          'SUM(ligne.debit) as total_debit',
          'SUM(ligne.credit) as total_credit',
        ])
        .getRawOne();

      const debit = parseFloat(lignes?.total_debit) || 0;
      const credit = parseFloat(lignes?.total_credit) || 0;
      const solde = debit - credit;

      // Ne garder que les clients avec un solde créditeur (négatif)
      if (solde < 0) {
        balances.push({
          compteClient: compte.numero_compte,
          nomClient: compte.libelle,
          solde: Math.abs(solde),
          tauxTVA: compte.taux_tva ?? 0,
          compteProduit: compte.compte_charge || '7',
          compteTVA: compte.compte_tva || '44571',
        });
      }
    }

    return balances;
  }
}
