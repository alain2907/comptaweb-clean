import { Controller, Get, Query } from '@nestjs/common';
import { EtatsService } from './etats.service';

@Controller('etats')
export class EtatsController {
  constructor(private readonly etatsService: EtatsService) {}

  @Get('balance-progressive')
  async getBalanceProgressive(
    @Query('to') to: string,
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('compteDebut') compteDebut?: string,
    @Query('compteFin') compteFin?: string,
    @Query('classe') classe?: string,
  ) {
    if (!to || !/^\d{4}-\d{2}$/.test(to)) {
      return { error: "Paramètre 'to' attendu au format YYYY-MM" };
    }
    if (!entrepriseId || !exerciceId) {
      return { error: "Paramètres 'entrepriseId' et 'exerciceId' requis" };
    }

    return this.etatsService.calculateBalanceProgressive(
      to,
      parseInt(entrepriseId),
      parseInt(exerciceId),
      compteDebut,
      compteFin,
      classe,
    );
  }

  @Get('mouvements-compte')
  async getMouvementsCompte(
    @Query('compte') compte: string,
    @Query('to') to: string,
    @Query('exerciceId') exerciceId: string,
  ) {
    if (!compte || !to || !exerciceId) {
      return { error: "Paramètres 'compte', 'to' et 'exerciceId' requis" };
    }

    return this.etatsService.getMouvementsCompte(
      compte,
      to,
      parseInt(exerciceId),
    );
  }
}
