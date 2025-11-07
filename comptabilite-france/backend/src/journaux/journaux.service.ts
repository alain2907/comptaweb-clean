import { Injectable, NotFoundException } from '@nestjs/common';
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
      where: { entreprise_id: entrepriseId },
      order: { code: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Journal> {
    const journal = await this.journalRepository.findOne({ where: { id } });
    if (!journal) {
      throw new NotFoundException(`Journal avec l'id ${id} non trouvé`);
    }
    return journal;
  }

  async create(journalData: Partial<Journal>): Promise<Journal> {
    const journal = this.journalRepository.create(journalData);
    return await this.journalRepository.save(journal);
  }

  async update(id: number, journalData: Partial<Journal>): Promise<Journal> {
    const journal = await this.findOne(id);
    Object.assign(journal, journalData);
    return await this.journalRepository.save(journal);
  }

  async remove(id: number): Promise<void> {
    const journal = await this.findOne(id);
    await this.journalRepository.remove(journal);
  }
}
 
