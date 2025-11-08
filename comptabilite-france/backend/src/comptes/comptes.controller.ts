import { Controller, Get, Query, ParseIntPipe, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ComptesService } from './comptes.service';

@Controller('comptes')
export class ComptesController {
  constructor(private readonly comptesService: ComptesService) {}

  @Get()
  async findAll(@Query('entreprise_id', ParseIntPipe) entrepriseId: number) {
    return await this.comptesService.findAll(entrepriseId);
  }

  @Get('search')
  async search(
    @Query('entreprise_id', ParseIntPipe) entrepriseId: number,
    @Query('q') query: string,
  ) {
    return await this.comptesService.search(entrepriseId, query);
  }

  @Post()
  async create(@Body() data: { entreprise_id: number; numero_compte: string; libelle: string }) {
    return await this.comptesService.findOrCreate(
      data.entreprise_id,
      data.numero_compte,
      data.libelle,
    );
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: { libelle?: string; taux_tva?: number | null; compte_charge?: string | null; compte_tva?: string | null }) {
    return await this.comptesService.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.comptesService.remove(id);
  }

  @Post('fusionner')
  async fusionner(@Body() data: {
    entreprise_id: number;
    comptes_source: string[];
    compte_destination: string;
  }) {
    return await this.comptesService.fusionner(
      data.entreprise_id,
      data.comptes_source,
      data.compte_destination,
    );
  }
}
