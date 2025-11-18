import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';
import { GrandLivreController } from './grand-livre.controller';
import { GrandLivreService } from './grand-livre.service';

@Module({
  imports: [TypeOrmModule.forFeature([LigneEcriture, Ecriture, Compte])],
  controllers: [GrandLivreController],
  providers: [GrandLivreService],
  exports: [GrandLivreService],
})
export class GrandLivreModule {}
