import { Controller, Get, Query, ParseIntPipe } from '@nestjs/common';
import { GrandLivreService } from './grand-livre.service';

@Controller('grand-livre')
export class GrandLivreController {
  constructor(private readonly grandLivreService: GrandLivreService) {}

  @Get()
  async getGrandLivre(
    @Query('entreprise_id', ParseIntPipe) entreprise_id: number,
    @Query('date_debut') date_debut?: string,
    @Query('date_fin') date_fin?: string,
    @Query('exercice_id') exercice_id?: string,
    @Query('classes') classes?: string,
    @Query('compte_debut') compte_debut?: string,
    @Query('compte_fin') compte_fin?: string,
  ) {
    return await this.grandLivreService.genererGrandLivre({
      entreprise_id,
      date_debut,
      date_fin,
      exercice_id: exercice_id ? parseInt(exercice_id) : undefined,
      classes: classes ? classes.split(',') : undefined,
      compte_debut,
      compte_fin,
    });
  }
}
