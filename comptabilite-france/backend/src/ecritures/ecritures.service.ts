import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ecriture } from './ecriture.entity';
import { LigneEcriture } from './ligne-ecriture.entity';
import { ComptesService } from '../comptes/comptes.service';

export interface CreateEcritureDto {
  journal_id: number;
  exercice_id: number;
  date_ecriture: string | Date;
  numero_piece?: string;
  libelle: string;
  entreprise_id: number;
  lignes: {
    numero_compte: string;
    libelle_compte: string;
    debit: number;
    credit: number;
  }[];
}

@Injectable()
export class EcrituresService {
  constructor(
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
    @InjectRepository(LigneEcriture)
    private ligneRepository: Repository<LigneEcriture>,
    private comptesService: ComptesService,
  ) {}

  async create(data: CreateEcritureDto): Promise<Ecriture> {
    // Validation: débit = crédit
    const totalDebit = data.lignes.reduce((sum, l) => sum + Number(l.debit), 0);
    const totalCredit = data.lignes.reduce((sum, l) => sum + Number(l.credit), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      throw new Error(`L'écriture n'est pas équilibrée: Débit=${totalDebit}, Crédit=${totalCredit}`);
    }

    // Créer ou récupérer les comptes pour chaque ligne
    for (const ligne of data.lignes) {
      await this.comptesService.findOrCreate(
        data.entreprise_id,
        ligne.numero_compte,
        ligne.libelle_compte,
      );
    }

    // Créer l'écriture avec ses lignes
    const ecriture = this.ecritureRepository.create({
      journal_id: data.journal_id,
      exercice_id: data.exercice_id,
      date_ecriture: data.date_ecriture,
      numero_piece: data.numero_piece,
      libelle: data.libelle,
      lignes: data.lignes.map(ligne =>
        this.ligneRepository.create({
          numero_compte: ligne.numero_compte,
          libelle_compte: ligne.libelle_compte,
          debit: ligne.debit,
          credit: ligne.credit,
        })
      ),
    });

    return await this.ecritureRepository.save(ecriture);
  }

  async findAll(
    entrepriseId: number,
    exerciceId?: number,
    journalId?: number,
    dateDebut?: string,
    dateFin?: string,
  ): Promise<Ecriture[]> {
    const query = this.ecritureRepository
      .createQueryBuilder('ecriture')
      .leftJoinAndSelect('ecriture.lignes', 'lignes')
      .leftJoinAndSelect('ecriture.journal', 'journal')
      .leftJoinAndSelect('ecriture.exercice', 'exercice')
      .where('journal.entreprise_id = :entrepriseId', { entrepriseId });

    if (exerciceId) {
      query.andWhere('ecriture.exercice_id = :exerciceId', { exerciceId });
    }

    if (journalId) {
      query.andWhere('ecriture.journal_id = :journalId', { journalId });
    }

    if (dateDebut) {
      query.andWhere('ecriture.date_ecriture >= :dateDebut', { dateDebut });
    }

    if (dateFin) {
      query.andWhere('ecriture.date_ecriture <= :dateFin', { dateFin });
    }

    return await query
      .orderBy('ecriture.date_ecriture', 'DESC')
      .addOrderBy('ecriture.id', 'DESC')
      .getMany();
  }

  async findOne(id: number): Promise<Ecriture | null> {
    return await this.ecritureRepository.findOne({
      where: { id },
      relations: ['lignes', 'journal', 'exercice'],
    });
  }

  async update(id: number, data: CreateEcritureDto): Promise<Ecriture> {
    // Validation: débit = crédit
    const totalDebit = data.lignes.reduce((sum, l) => sum + Number(l.debit), 0);
    const totalCredit = data.lignes.reduce((sum, l) => sum + Number(l.credit), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      throw new Error(`L'écriture n'est pas équilibrée: Débit=${totalDebit}, Crédit=${totalCredit}`);
    }

    // Trouver l'écriture existante
    const ecriture = await this.ecritureRepository.findOne({
      where: { id },
      relations: ['lignes'],
    });

    if (!ecriture) {
      throw new Error('Écriture introuvable');
    }

    // Créer ou récupérer les comptes pour chaque ligne
    for (const ligne of data.lignes) {
      await this.comptesService.findOrCreate(
        data.entreprise_id,
        ligne.numero_compte,
        ligne.libelle_compte,
      );
    }

    // Supprimer les anciennes lignes
    if (ecriture.lignes && ecriture.lignes.length > 0) {
      await this.ligneRepository.remove(ecriture.lignes);
    }

    // Mettre à jour l'écriture
    ecriture.journal_id = data.journal_id;
    ecriture.exercice_id = data.exercice_id;
    ecriture.date_ecriture = typeof data.date_ecriture === 'string' ? new Date(data.date_ecriture) : data.date_ecriture;
    ecriture.numero_piece = data.numero_piece || '';
    ecriture.libelle = data.libelle;
    ecriture.lignes = data.lignes.map(ligne =>
      this.ligneRepository.create({
        numero_compte: ligne.numero_compte,
        libelle_compte: ligne.libelle_compte,
        debit: ligne.debit,
        credit: ligne.credit,
      })
    );

    return await this.ecritureRepository.save(ecriture);
  }

  async delete(id: number): Promise<void> {
    await this.ecritureRepository.delete(id);
  }

  async deleteAll(entrepriseId: number, exerciceId?: number): Promise<number> {
    // D'abord, récupérer les IDs des écritures à supprimer
    const query = this.ecritureRepository
      .createQueryBuilder('ecriture')
      .leftJoin('ecriture.journal', 'journal')
      .select('ecriture.id')
      .where('journal.entreprise_id = :entrepriseId', { entrepriseId });

    if (exerciceId) {
      query.andWhere('ecriture.exercice_id = :exerciceId', { exerciceId });
    }

    const ecrituresASupprimer = await query.getMany();
    const ids = ecrituresASupprimer.map(e => e.id);

    if (ids.length === 0) {
      return 0;
    }

    // Supprimer d'abord les lignes d'écritures (clé étrangère)
    await this.ligneRepository
      .createQueryBuilder()
      .delete()
      .from(LigneEcriture)
      .where('ecriture_id IN (:...ids)', { ids })
      .execute();

    // Puis supprimer les écritures
    const result = await this.ecritureRepository
      .createQueryBuilder()
      .delete()
      .from(Ecriture)
      .whereInIds(ids)
      .execute();

    return result.affected || 0;
  }
}
