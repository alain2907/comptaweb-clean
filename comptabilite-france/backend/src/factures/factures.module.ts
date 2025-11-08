import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturesController } from './factures.controller';
import { FacturesService } from './factures.service';
import { FacturesAutoService } from './factures-auto.service';
import { FactureCounter } from './facture-counter.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Compte } from '../comptes/compte.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FactureCounter, LigneEcriture, Compte])],
  controllers: [FacturesController],
  providers: [FacturesService, FacturesAutoService],
  exports: [FacturesService, FacturesAutoService],
})
export class FacturesModule {}
