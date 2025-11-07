import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Compte } from './compte.entity';

@Injectable()
export class ComptesService {
  constructor(
    @InjectRepository(Compte)
    private compteRepository: Repository<Compte>,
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
    return await this.compteRepository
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
}
