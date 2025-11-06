import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LibelleCompteMap } from './libelle-compte-map.entity';

@Injectable()
export class LibelleCompteMapService {
  constructor(
    @InjectRepository(LibelleCompteMap)
    private libelleCompteMapRepository: Repository<LibelleCompteMap>,
  ) {}

  async findByEntreprise(entrepriseId: number): Promise<LibelleCompteMap[]> {
    return this.libelleCompteMapRepository.find({
      where: { entreprise_id: entrepriseId },
      order: { libelle: 'ASC' },
    });
  }

  async upsert(
    entrepriseId: number,
    libelle: string,
    numeroCompte: string,
  ): Promise<LibelleCompteMap> {
    // Chercher si existe déjà
    let map = await this.libelleCompteMapRepository.findOne({
      where: {
        entreprise_id: entrepriseId,
        libelle: libelle,
      },
    });

    if (map) {
      // Mettre à jour
      map.numero_compte = numeroCompte;
      return this.libelleCompteMapRepository.save(map);
    } else {
      // Créer
      map = this.libelleCompteMapRepository.create({
        entreprise_id: entrepriseId,
        libelle: libelle,
        numero_compte: numeroCompte,
      });
      return this.libelleCompteMapRepository.save(map);
    }
  }

  async delete(id: number): Promise<void> {
    await this.libelleCompteMapRepository.delete(id);
  }
}
