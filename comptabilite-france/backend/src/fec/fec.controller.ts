import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FECService } from './fec.service';
import * as iconv from 'iconv-lite';

@Controller('fec')
export class FECController {
  constructor(private readonly fecService: FECService) {}

  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  async importFEC(
    @UploadedFile() file: Express.Multer.File,
    @Body('entreprise_id') entrepriseId: string,
    @Body('exercice_id') exerciceId: string,
  ) {
    if (!file) {
      throw new BadRequestException('Aucun fichier fourni');
    }

    if (!entrepriseId || !exerciceId) {
      throw new BadRequestException('entreprise_id et exercice_id requis');
    }

    // Détecter l'encodage du fichier et le convertir en UTF-8
    // La plupart des fichiers FEC français sont en ISO-8859-1 (Latin-1)
    let fileContent: string;
    try {
      // Utiliser ISO-8859-1 qui est l'encodage standard pour les fichiers FEC
      fileContent = iconv.decode(file.buffer, 'ISO-8859-1');
    } catch (error) {
      // Fallback sur UTF-8 si ISO-8859-1 échoue
      fileContent = file.buffer.toString('utf-8');
    }

    const result = await this.fecService.importFEC(
      parseInt(entrepriseId),
      parseInt(exerciceId),
      fileContent,
    );

    return {
      success: true,
      imported: result.imported,
      errors: result.errors,
    };
  }
}
