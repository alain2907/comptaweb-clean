import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FECController } from './fec.controller';
import { FECService } from './fec.service';
import { Ecriture } from '../ecritures/ecriture.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Journal } from '../journaux/journal.entity';
import { Exercice } from '../exercices/exercice.entity';
import { ComptesModule } from '../comptes/comptes.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ecriture, LigneEcriture, Journal, Exercice]),
    ComptesModule,
  ],
  controllers: [FECController],
  providers: [FECService],
  exports: [FECService],
})
export class FECModule {}
