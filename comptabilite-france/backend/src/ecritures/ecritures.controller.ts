import {
  Controller,
  Get,
  Post,
  Delete,
  Patch,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { EcrituresService } from './ecritures.service';
import type { CreateEcritureDto } from './ecritures.service';

@Controller('ecritures')
export class EcrituresController {
  constructor(private readonly ecrituresService: EcrituresService) {}

  @Post()
  async create(@Body() data: CreateEcritureDto) {
    return await this.ecrituresService.create(data);
  }

  @Get()
  async findAll(
    @Query('entreprise_id', ParseIntPipe) entrepriseId: number,
    @Query('exercice_id') exerciceId?: string,
    @Query('journal_id') journalId?: string,
    @Query('date_debut') dateDebut?: string,
    @Query('date_fin') dateFin?: string,
  ) {
    return await this.ecrituresService.findAll(
      entrepriseId,
      exerciceId ? parseInt(exerciceId) : undefined,
      journalId ? parseInt(journalId) : undefined,
      dateDebut,
      dateFin,
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.ecrituresService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: CreateEcritureDto) {
    return await this.ecrituresService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.ecrituresService.delete(id);
    return { message: 'Écriture supprimée' };
  }

  @Delete()
  async deleteAll(
    @Query('entreprise_id', ParseIntPipe) entrepriseId: number,
    @Query('exercice_id') exerciceId?: string,
  ) {
    const deleted = await this.ecrituresService.deleteAll(
      entrepriseId,
      exerciceId ? parseInt(exerciceId) : undefined,
    );
    return { message: `${deleted} écriture(s) supprimée(s)`, deleted };
  }
}
