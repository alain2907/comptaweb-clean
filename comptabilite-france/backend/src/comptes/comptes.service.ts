import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Compte } from './compte.entity';
import { PcgReference } from './pcg-reference.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';

@Injectable()
export class ComptesService {
  constructor(
    @InjectRepository(Compte)
    private compteRepository: Repository<Compte>,
    @InjectRepository(PcgReference)
    private pcgReferenceRepository: Repository<PcgReference>,
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    private dataSource: DataSource,
  ) {}

  async findOrCreate(
    entrepriseId: number,
    numeroCompte: string,
    libelle: string,
  ): Promise<Compte> {
    // Chercher d'abord si le compte existe
    let compte = await this.compteRepository.findOne({
      where: {
        entreprise_id: entrepriseId,
        numero_compte: numeroCompte,
      },
    });

    // Si n'existe pas, le créer
    if (!compte) {
      compte = this.compteRepository.create({
        entreprise_id: entrepriseId,
        numero_compte: numeroCompte,
        libelle: libelle,
      });
      compte = await this.compteRepository.save(compte);
    }

    return compte;
  }

  async findAll(entrepriseId: number): Promise<Compte[]> {
    return await this.compteRepository.find({
      where: { entreprise_id: entrepriseId, actif: true },
      order: { numero_compte: 'ASC' },
    });
  }

  async search(entrepriseId: number, query: string): Promise<Compte[]> {
    // Chercher d'abord dans les comptes personnalisés
    const comptesPerso = await this.compteRepository
      .createQueryBuilder('compte')
      .where('compte.entreprise_id = :entrepriseId', { entrepriseId })
      .andWhere('compte.actif = :actif', { actif: true })
      .andWhere(
        '(compte.numero_compte LIKE :query OR compte.libelle LIKE :query)',
        { query: `%${query}%` },
      )
      .orderBy('compte.numero_compte', 'ASC')
      .limit(10)
      .getMany();

    // Si moins de 10 résultats, compléter avec le PCG
    if (comptesPerso.length < 10) {
      const pcgResults = await this.pcgReferenceRepository
        .createQueryBuilder('pcg')
        .where(
          '(pcg.numero_compte LIKE :query OR pcg.libelle LIKE :query)',
          { query: `%${query}%` },
        )
        .orderBy('pcg.numero_compte', 'ASC')
        .limit(10 - comptesPerso.length)
        .getMany();

      // Convertir PcgReference en Compte pour l'affichage
      const pcgAsComptes = pcgResults.map(pcg => {
        const compte = new Compte();
        compte.numero_compte = pcg.numero_compte;
        compte.libelle = pcg.libelle;
        compte.entreprise_id = entrepriseId;
        return compte;
      });

      return [...comptesPerso, ...pcgAsComptes];
    }

    return comptesPerso;
  }

  async update(id: number, data: { libelle?: string; taux_tva?: number | null; compte_charge?: string | null; compte_tva?: string | null }): Promise<Compte> {
    const compte = await this.compteRepository.findOne({ where: { id } });
    if (!compte) {
      throw new Error('Compte introuvable');
    }
    if (data.libelle !== undefined) {
      compte.libelle = data.libelle;
    }
    if (data.taux_tva !== undefined) {
      compte.taux_tva = data.taux_tva;
    }
    if (data.compte_charge !== undefined) {
      compte.compte_charge = data.compte_charge;
    }
    if (data.compte_tva !== undefined) {
      compte.compte_tva = data.compte_tva;
    }
    return await this.compteRepository.save(compte);
  }

  async remove(id: number): Promise<void> {
    const compte = await this.compteRepository.findOne({ where: { id } });
    if (!compte) {
      throw new Error('Compte introuvable');
    }
    compte.actif = false;
    await this.compteRepository.save(compte);
  }

  async fusionner(
    entrepriseId: number,
    comptesSource: string[],
    compteDestination: string,
  ): Promise<{ nb_lignes_transferees: number; nb_comptes_supprimes: number }> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Vérifier que le compte de destination existe
      const compteDestObj = await this.compteRepository.findOne({
        where: {
          entreprise_id: entrepriseId,
          numero_compte: compteDestination,
        },
      });

      if (!compteDestObj) {
        throw new Error(`Le compte de destination ${compteDestination} n'existe pas`);
      }

      let nbLignesTransferees = 0;
      let nbComptesSupprimes = 0;

      // Pour chaque compte source
      for (const compteSourceNum of comptesSource) {
        // Trouver le compte source
        const compteSourceObj = await this.compteRepository.findOne({
          where: {
            entreprise_id: entrepriseId,
            numero_compte: compteSourceNum,
          },
        });

        if (!compteSourceObj) {
          console.warn(`Compte source ${compteSourceNum} introuvable, ignoré`);
          continue;
        }

        // Transférer toutes les lignes d'écriture vers le compte de destination
        const result = await queryRunner.manager.update(
          LigneEcriture,
          { numero_compte: compteSourceNum },
          { numero_compte: compteDestination },
        );

        nbLignesTransferees += result.affected || 0;

        // Supprimer (désactiver) le compte source
        compteSourceObj.actif = false;
        await queryRunner.manager.save(compteSourceObj);
        nbComptesSupprimes++;
      }

      await queryRunner.commitTransaction();

      return {
        nb_lignes_transferees: nbLignesTransferees,
        nb_comptes_supprimes: nbComptesSupprimes,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
