import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exercice } from './exercice.entity';

@Injectable()
export class ExercicesService {
  constructor(
    @InjectRepository(Exercice)
    private exercicesRepository: Repository<Exercice>,
  ) {}

  async create(exercice: Partial<Exercice>): Promise<Exercice> {
    const newExercice = this.exercicesRepository.create(exercice);
    return await this.exercicesRepository.save(newExercice);
  }

  async findAll(): Promise<Exercice[]> {
    return await this.exercicesRepository.find({
      relations: ['entreprise'],
    });
  }

  async findByEntreprise(entrepriseId: number): Promise<Exercice[]> {
    return await this.exercicesRepository.find({
      where: { entreprise_id: entrepriseId },
      order: { annee: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Exercice | null> {
    return await this.exercicesRepository.findOne({
      where: { id },
      relations: ['entreprise'],
    });
  }

  async update(id: number, exercice: Partial<Exercice>): Promise<Exercice | null> {
    await this.exercicesRepository.update(id, exercice);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.exercicesRepository.delete(id);
  }
}
