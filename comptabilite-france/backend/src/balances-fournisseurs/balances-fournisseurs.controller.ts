import { Controller, Get, Query, Param } from '@nestjs/common';
import { BalancesFournisseursService } from './balances-fournisseurs.service';

@Controller('balances-fournisseurs')
export class BalancesFournisseursController {
  constructor(
    private readonly balancesFournisseursService: BalancesFournisseursService,
  ) {}

  @Get()
  async getBalances(
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('mois') mois?: string,
    @Query('annee') annee?: string,
  ) {
    return this.balancesFournisseursService.calculerBalances(
      parseInt(entrepriseId),
      parseInt(exerciceId),
      mois ? parseInt(mois) : undefined,
      annee ? parseInt(annee) : undefined,
    );
  }

  @Get('debiteurs')
  async getFournisseursDebiteurs(
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
    @Query('mois') mois?: string,
    @Query('annee') annee?: string,
  ) {
    return this.balancesFournisseursService.getFournisseursDebiteurs(
      parseInt(entrepriseId),
      parseInt(exerciceId),
      mois ? parseInt(mois) : undefined,
      annee ? parseInt(annee) : undefined,
    );
  }

  @Get('mensuelles/:compteFournisseur')
  async getBalancesMensuelles(
    @Param('compteFournisseur') compteFournisseur: string,
    @Query('entrepriseId') entrepriseId: string,
    @Query('exerciceId') exerciceId: string,
  ) {
    return this.balancesFournisseursService.getBalancesMensuelles(
      parseInt(entrepriseId),
      parseInt(exerciceId),
      compteFournisseur,
    );
  }
}
