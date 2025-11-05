import { Controller, Get, Query, ParseIntPipe } from '@nestjs/common';
import { JournauxService } from './journaux.service';

@Controller('journaux')
export class JournauxController {
  constructor(private readonly journauxService: JournauxService) {}

  @Get()
  async findByEntreprise(@Query('entreprise_id', ParseIntPipe) entrepriseId: number) {
    return await this.journauxService.findByEntreprise(entrepriseId);
  }
}
