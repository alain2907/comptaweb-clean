import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { LibelleCompteMapService } from './libelle-compte-map.service';
import { LibelleCompteMap } from './libelle-compte-map.entity';

@Controller('libelle-compte-maps')
export class LibelleCompteMapController {
  constructor(
    private readonly libelleCompteMapService: LibelleCompteMapService,
  ) {}

  @Get()
  async findByEntreprise(
    @Query('entreprise_id') entrepriseId: string,
  ): Promise<LibelleCompteMap[]> {
    return this.libelleCompteMapService.findByEntreprise(Number(entrepriseId));
  }

  @Post()
  async upsert(
    @Body()
    body: {
      entreprise_id: number;
      libelle: string;
      numero_compte: string;
    },
  ): Promise<LibelleCompteMap> {
    return this.libelleCompteMapService.upsert(
      body.entreprise_id,
      body.libelle,
      body.numero_compte,
    );
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.libelleCompteMapService.delete(Number(id));
  }
}
