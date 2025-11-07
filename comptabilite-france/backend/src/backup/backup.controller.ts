import { Controller, Get, Post, Res, UseInterceptors, UploadedFile, HttpException, HttpStatus } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { BackupService } from './backup.service';

@Controller('backup')
export class BackupController {
  constructor(private readonly backupService: BackupService) {}

  @Get('export')
  async exportDatabase(@Res() res: Response) {
    try {
      const { buffer, filename } = await this.backupService.exportDatabase();

      res.set({
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.length,
      });

      res.send(buffer);
    } catch (error) {
      throw new HttpException(
        'Erreur lors de l\'export de la base de données',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  async importDatabase(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new HttpException('Aucun fichier fourni', HttpStatus.BAD_REQUEST);
    }

    try {
      await this.backupService.importDatabase(file.buffer);
      return { message: 'Base de données restaurée avec succès' };
    } catch (error) {
      throw new HttpException(
        'Erreur lors de l\'import de la base de données',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('list')
  async listBackups() {
    try {
      const backups = await this.backupService.listBackups();
      return backups;
    } catch (error) {
      throw new HttpException(
        'Erreur lors de la récupération des sauvegardes',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
