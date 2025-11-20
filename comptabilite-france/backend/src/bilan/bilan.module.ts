import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BilanController } from './bilan.controller';
import { BilanInitController } from './bilan-init.controller';
import { BilanService } from './bilan.service';
import { BilanMapping } from './bilan-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BilanMapping, LigneEcriture, Ecriture])],
  controllers: [BilanController, BilanInitController],
  providers: [BilanService],
  exports: [BilanService],
})
export class BilanModule {}
