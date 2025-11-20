import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { BilanController } from './bilan.controller';
import { BilanInitController } from './bilan-init.controller';
import { BilanService } from './bilan.service';
import { BilanMapping } from './bilan-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { initBilanMapping } from './init-bilan-mapping';

@Module({
  imports: [TypeOrmModule.forFeature([BilanMapping, LigneEcriture, Ecriture])],
  controllers: [BilanController, BilanInitController],
  providers: [BilanService],
  exports: [BilanService],
})
export class BilanModule implements OnModuleInit {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async onModuleInit() {
    // Auto-initialisation de la table bilan_mapping au premier démarrage
    const bilanMappingRepository = this.dataSource.getRepository(BilanMapping);
    const count = await bilanMappingRepository.count();

    if (count === 0) {
      console.log('🔧 Initialisation automatique de la table bilan_mapping...');
      await initBilanMapping(this.dataSource);
      console.log('✅ Table bilan_mapping initialisée automatiquement');
    }
  }
}
