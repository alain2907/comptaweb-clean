import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtatsController } from './etats.controller';
import { EtatsService } from './etats.service';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LigneEcriture])],
  controllers: [EtatsController],
  providers: [EtatsService],
  exports: [EtatsService],
})
export class EtatsModule {}
