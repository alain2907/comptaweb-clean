import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Journal } from './journal.entity';

@Injectable()
export class JournauxService {
  constructor(
    @InjectRepository(Journal)
    private journalRepository: Repository<Journal>,
  ) {}

  async findByEntreprise(entrepriseId: number): Promise<Journal[]> {
    return await this.journalRepository.find({
      where: { entreprise_id: entrepriseId, actif: true },
      order: { code: 'ASC' },
    });
  }
}
