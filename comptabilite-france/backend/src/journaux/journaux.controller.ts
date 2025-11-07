import { Controller, Get, Post, Patch, Delete, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { JournauxService } from './journaux.service';
import { Journal } from './journal.entity';

@Controller('journaux')
export class JournauxController {
  constructor(private readonly journauxService: JournauxService) {}

  @Get()
  async findByEntreprise(@Query('entreprise_id', ParseIntPipe) entrepriseId: number) {
    return await this.journauxService.findByEntreprise(entrepriseId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.journauxService.findOne(id);
  }

  @Post()
  async create(@Body() journalData: Partial<Journal>) {
    return await this.journauxService.create(journalData);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() journalData: Partial<Journal>,
  ) {
    return await this.journauxService.update(id, journalData);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.journauxService.remove(id);
    return { message: 'Journal supprimé avec succès' };
  }
}
