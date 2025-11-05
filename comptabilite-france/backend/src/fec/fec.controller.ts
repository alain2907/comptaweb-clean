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

    const fileContent = file.buffer.toString('utf-8');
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
