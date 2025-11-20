import { Controller, Get, Put, Query, Body, ParseIntPipe } from '@nestjs/common';
import { BilanService } from './bilan.service';

@Controller('bilan')
export class BilanController {
  constructor(private readonly bilanService: BilanService) {}

  @Get()
  async getBilan(
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('exercice_id', ParseIntPipe) exercice_id: number,
    @Query('date_cloture') date_cloture: string,
    @Query('comparatif') comparatif?: string,
    @Query('exercice_id_n_1') exercice_id_n_1?: string,
    @Query('date_cloture_n_1') date_cloture_n_1?: string,
  ) {
    return await this.bilanService.calculerBilan({
      entreprise_id,
      exercice_id,
      date_cloture,
      comparatif: comparatif === 'true',
      exercice_id_n_1: exercice_id_n_1 ? parseInt(exercice_id_n_1) : undefined,
      date_cloture_n_1: date_cloture_n_1 || undefined,
    });
  }

  @Get('detail')
  async getDetailLigne(
    @Query('code_poste') code_poste: string,
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('exercice_id', ParseIntPipe) exercice_id: number,
    @Query('date_cloture') date_cloture: string,
  ) {
    return await this.bilanService.getDetailLigne({
      code_poste,
      entreprise_id,
      exercice_id,
      date_cloture,
    });
  }

  @Put('mapping')
  async updateMapping(
    @Body() body: { code_poste: string; compte_debut: string; compte_fin: string },
  ) {
    return await this.bilanService.updateMapping(
      body.code_poste,
      body.compte_debut,
      body.compte_fin,
    );
  }
}
