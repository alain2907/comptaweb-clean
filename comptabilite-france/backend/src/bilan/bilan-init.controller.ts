import { Controller, Post } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { initBilanMapping } from './init-bilan-mapping';

@Controller('bilan')
export class BilanInitController {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  @Post('init-mapping')
  async initMapping() {
    try {
      await initBilanMapping(this.dataSource);
      return {
        success: true,
        message: 'Table bilan_mapping initialisée avec succès',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Erreur lors de l\'initialisation',
        error: error.message,
      };
    }
  }
}
