import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FactureCounter } from './facture-counter.entity';

@Injectable()
export class FacturesService {
  constructor(
    @InjectRepository(FactureCounter)
    private factureCounterRepository: Repository<FactureCounter>,
  ) {}

  async getProchainNumero(
    entrepriseId: number,
    exerciceId: number,
  ): Promise<number> {
    let counter = await this.factureCounterRepository.findOne({
      where: { entreprise_id: entrepriseId, exercice_id: exerciceId },
    });

    if (!counter) {
      counter = this.factureCounterRepository.create({
        entreprise_id: entrepriseId,
        exercice_id: exerciceId,
        dernier_numero: 1,
      });
      await this.factureCounterRepository.save(counter);
      return 1;
    }

    return counter.dernier_numero;
  }

  async incrementerNumero(
    entrepriseId: number,
    exerciceId: number,
    nbFactures: number,
  ): Promise<void> {
    let counter = await this.factureCounterRepository.findOne({
      where: { entreprise_id: entrepriseId, exercice_id: exerciceId },
    });

    if (!counter) {
      counter = this.factureCounterRepository.create({
        entreprise_id: entrepriseId,
        exercice_id: exerciceId,
        dernier_numero: nbFactures + 1,
      });
    } else {
      counter.dernier_numero += nbFactures;
    }

    counter.updated_at = new Date();
    await this.factureCounterRepository.save(counter);
  }
}
