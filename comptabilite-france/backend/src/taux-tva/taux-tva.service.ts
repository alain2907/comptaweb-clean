import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TauxTVA } from './taux-tva.entity';

@Injectable()
export class TauxTVAService {
  constructor(
    @InjectRepository(TauxTVA)
    private tauxTvaRepository: Repository<TauxTVA>,
  ) {}

  async findByEntreprise(entrepriseId: number): Promise<TauxTVA[]> {
    return this.tauxTvaRepository.find({
      where: { entreprise_id: entrepriseId, actif: true },
      order: { type: 'ASC', taux: 'DESC' },
    });
  }

  async findOne(id: number): Promise<TauxTVA | null> {
    return this.tauxTvaRepository.findOne({ where: { id } });
  }

  async create(data: Partial<TauxTVA>): Promise<TauxTVA> {
    const taux = this.tauxTvaRepository.create(data);
    return this.tauxTvaRepository.save(taux);
  }

  async update(id: number, data: Partial<TauxTVA>): Promise<TauxTVA | null> {
    await this.tauxTvaRepository.update(id, data);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.tauxTvaRepository.delete(id);
  }
}
