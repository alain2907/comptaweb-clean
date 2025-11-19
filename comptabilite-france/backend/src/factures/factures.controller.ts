import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { FacturesService } from './factures.service';
import { FacturesAutoService } from './factures-auto.service';

@Controller('factures')
export class FacturesController {
  constructor(
    private readonly facturesService: FacturesService,
    private readonly facturesAutoService: FacturesAutoService,
  ) {}

  @Get('prochain-numero')
  async getProchainNumero(
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
  ) {
    const numero = await this.facturesService.getProchainNumero(
      parseInt(entrepriseId),
      parseInt(exerciceId),
    );
    return { numero };
  }

  @Post('incrementer')
  async incrementerNumero(
    @Body('entrepriseId') entrepriseId: number,
    @Body('exerciceId') exerciceId: number,
    @Body('nbFactures') nbFactures: number,
  ) {
    await this.facturesService.incrementerNumero(
      entrepriseId,
      exerciceId,
      nbFactures,
    );
    return { success: true };
  }

  @Get('balance-clients')
  async getBalanceClients(
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('mois') mois: string,
    @Query('annee') annee: string,
    @Query('typeJournal') typeJournal?: 'VE' | 'HA',
  ) {
    const balances = await this.facturesAutoService.getBalanceClients(
      parseInt(entrepriseId),
      parseInt(exerciceId),
      parseInt(mois),
      parseInt(annee),
      typeJournal || 'VE',
    );
    return { balances };
  }
}
