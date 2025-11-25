import { Controller, Get, Put, Query, Body, ParseIntPipe } from '@nestjs/common';
import { CompteResultatService } from './compte-resultat.service';

@Controller('compte-resultat')
export class CompteResultatController {
  constructor(private readonly compteResultatService: CompteResultatService) {}

  @Get()
  async getCompteResultat(
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('exercice_id', ParseIntPipe) exercice_id: number,
    @Query('date_debut') date_debut: string,
    @Query('date_fin') date_fin: string,
    @Query('comparatif') comparatif?: string,
    @Query('exercice_id_n_1') exercice_id_n_1?: string,
    @Query('date_debut_n_1') date_debut_n_1?: string,
    @Query('date_fin_n_1') date_fin_n_1?: string,
  ) {
    return await this.compteResultatService.calculerCompteResultat({
      entreprise_id,
      exercice_id,
      date_debut,
      date_fin,
      comparatif: comparatif === 'true',
      exercice_id_n_1: exercice_id_n_1 ? parseInt(exercice_id_n_1) : undefined,
      date_debut_n_1: date_debut_n_1 || undefined,
      date_fin_n_1: date_fin_n_1 || undefined,
    });
  }

  @Get('detail')
  async getDetailLigne(
    @Query('code_poste') code_poste: string,
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('exercice_id', ParseIntPipe) exercice_id: number,
    @Query('date_debut') date_debut: string,
    @Query('date_fin') date_fin: string,
  ) {
    return await this.compteResultatService.getDetailLigne({
      code_poste,
      entreprise_id,
      exercice_id,
      date_debut,
      date_fin,
    });
  }

  @Put('mapping')
  async updateMapping(
    @Body() body: { code_poste: string; compte_debut: string; compte_fin: string },
  ) {
    return await this.compteResultatService.updateMapping(
      body.code_poste,
      body.compte_debut,
      body.compte_fin,
    );
  }
}
