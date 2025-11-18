import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';

export interface LigneGrandLivre {
  ecriture_id: number;
  date_ecriture: string;
  numero_piece: string;
  libelle_ecriture: string;
  numero_compte: string;
  libelle_compte: string;
  debit: number;
  credit: number;
  solde: number;
}

@Injectable()
export class GrandLivreService {
  constructor(
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
    @InjectRepository(Compte)
    private compteRepository: Repository<Compte>,
  ) {}

  async genererGrandLivre(params: {
    entreprise_id: number;
    date_debut?: string;
    date_fin?: string;
    exercice_id?: number;
    classes?: string[];
    compte_debut?: string;
    compte_fin?: string;
  }): Promise<LigneGrandLivre[]> {
    const {
      entreprise_id,
      date_debut,
      date_fin,
      exercice_id,
      classes,
      compte_debut,
      compte_fin,
    } = params;

    // Construction de la requête pour les lignes d'écriture
    let query = this.ligneEcritureRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.exercice', 'exercice')
      .where('exercice.entreprise_id = :entreprise_id', { entreprise_id })
      .orderBy('ligne.numero_compte', 'ASC')
      .addOrderBy('ecriture.date_ecriture', 'ASC')
      .addOrderBy('ecriture.id', 'ASC');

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

    // Récupération des lignes avec les écritures
    const lignes = await query
      .leftJoinAndSelect('ligne.ecriture', 'ecriture_data')
      .getMany();

    // Calcul du solde progressif par compte
    const lignesGrandLivre: LigneGrandLivre[] = [];
    const soldesParCompte: { [key: string]: number } = {};

    for (const ligne of lignes) {
      const ecriture = ligne.ecriture;

      // Initialiser le solde du compte si pas encore fait
      if (!soldesParCompte[ligne.numero_compte]) {
        soldesParCompte[ligne.numero_compte] = 0;
      }

      // Calculer le mouvement (débit - crédit)
      const mouvement = Number(ligne.debit) - Number(ligne.credit);

      // Mettre à jour le solde progressif
      soldesParCompte[ligne.numero_compte] += mouvement;

      lignesGrandLivre.push({
        ecriture_id: ecriture.id,
        date_ecriture: ecriture.date_ecriture.toString(),
        numero_piece: ecriture.numero_piece,
        libelle_ecriture: ecriture.libelle,
        numero_compte: ligne.numero_compte,
        libelle_compte: ligne.libelle_compte,
        debit: Number(ligne.debit),
        credit: Number(ligne.credit),
        solde: soldesParCompte[ligne.numero_compte],
      });
    }

    return lignesGrandLivre;
  }
}
