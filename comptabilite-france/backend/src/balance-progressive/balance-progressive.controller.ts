import { Controller, Get, Query, ParseIntPipe } from '@nestjs/common';
import { BalanceProgressiveService } from './balance-progressive.service';

@Controller('balance-progressive')
export class BalanceProgressiveController {
  constructor(private readonly balanceProgressiveService: BalanceProgressiveService) {}

  @Get()
  async getBalanceProgressive(
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('date_debut') date_debut?: string,
    @Query('date_fin') date_fin?: string,
    @Query('exercice_id') exercice_id?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compte_debut?: string,
    @Query('compte_fin') compte_fin?: string,
    @Query('inclure_comptes_vides') inclure_comptes_vides?: string,
  ) {
    return await this.balanceProgressiveService.calculerBalanceProgressive({
      entreprise_id,
      date_debut,
      date_fin,
      exercice_id: exercice_id ? parseInt(exercice_id) : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut,
      compte_fin,
      inclure_comptes_vides: inclure_comptes_vides === 'true',
    });
  }
}
