import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { TauxTVAService } from './taux-tva.service';
import { TauxTVA } from './taux-tva.entity';

@Controller('taux-tva')
export class TauxTVAController {
  constructor(private readonly tauxTvaService: TauxTVAService) {}

  @Get()
  async findAll(@Query('entreprise_id') entrepriseId: string): Promise<TauxTVA[]> {
    return this.tauxTvaService.findByEntreprise(Number(entrepriseId));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<TauxTVA | null> {
    return this.tauxTvaService.findOne(Number(id));
  }

  @Post()
  async create(@Body() data: Partial<TauxTVA>): Promise<TauxTVA> {
    return this.tauxTvaService.create(data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: Partial<TauxTVA>): Promise<TauxTVA | null> {
    return this.tauxTvaService.update(Number(id), data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.tauxTvaService.delete(Number(id));
  }
}
