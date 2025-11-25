import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CompteResultatController } from './compte-resultat.controller';
import { CompteResultatService } from './compte-resultat.service';
import { CompteResultatMapping } from './compte-resultat-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { initCompteResultatMapping } from './init-compte-resultat-mapping';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CompteResultatMapping,
      LigneEcriture,
      Ecriture,
    ]),
  ],
  controllers: [CompteResultatController],
  providers: [CompteResultatService],
  exports: [CompteResultatService],
})
export class CompteResultatModule implements OnModuleInit {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async onModuleInit() {
    // Auto-initialisation de la table compte_resultat_mapping au premier démarrage
    const compteResultatMappingRepository = this.dataSource.getRepository(
      CompteResultatMapping,
    );
    const count = await compteResultatMappingRepository.count();

    if (count === 0) {
      console.log(
        '🔧 Initialisation automatique de la table compte_resultat_mapping...',
      );
      await initCompteResultatMapping(this.dataSource);
      console.log(
        '✅ Table compte_resultat_mapping initialisée automatiquement',
      );
    }
  }
}
