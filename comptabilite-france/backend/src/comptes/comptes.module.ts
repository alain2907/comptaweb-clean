import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Compte } from './compte.entity';
import { PcgReference } from './pcg-reference.entity';
import { ComptesController } from './comptes.controller';
import { ComptesService } from './comptes.service';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Compte, PcgReference, LigneEcriture])],
  controllers: [ComptesController],
  providers: [ComptesService],
  exports: [ComptesService],
})
export class ComptesModule {}
