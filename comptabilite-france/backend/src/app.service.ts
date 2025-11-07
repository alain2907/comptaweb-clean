import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Journal } from './journaux/journal.entity';
import { Exercice } from './exercices/exercice.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Journal)
    private journalRepository: Repository<Journal>,
    @InjectRepository(Exercice)
    private exerciceRepository: Repository<Exercice>,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async initData() {
    const entrepriseId = 1;

    // Créer les journaux par défaut
    const journaux = [
      { code: 'HA', libelle: 'Achats', entreprise_id: entrepriseId },
      { code: 'VE', libelle: 'Ventes', entreprise_id: entrepriseId },
      { code: 'BQ', libelle: 'Banque', entreprise_id: entrepriseId },
      { code: 'CA', libelle: 'Caisse', entreprise_id: entrepriseId },
      { code: 'OD', libelle: 'Opérations Diverses', entreprise_id: entrepriseId },
    ];

    const journauxCreated: Journal[] = [];
    for (const j of journaux) {
      const exists = await this.journalRepository.findOne({
        where: { entreprise_id: entrepriseId, code: j.code },
      });
      if (!exists) {
        const journal = this.journalRepository.create(j);
        journauxCreated.push(await this.journalRepository.save(journal));
      }
    }

    // Créer l'exercice par défaut
    const exerciceExists = await this.exerciceRepository.findOne({
      where: { entreprise_id: entrepriseId, annee: 2025 },
    });

    let exercice;
    if (!exerciceExists) {
      exercice = this.exerciceRepository.create({
        entreprise_id: entrepriseId,
        annee: 2025,
        date_debut: new Date('2025-01-01'),
        date_fin: new Date('2025-12-31'),
        cloture: false,
      });
      exercice = await this.exerciceRepository.save(exercice);
    }

    return {
      message: 'Données initialisées',
      journaux: journauxCreated,
      exercice: exercice || exerciceExists,
    };
  }
}
