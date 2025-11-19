import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceProgressiveService } from './balance-progressive.service';
import { BalanceProgressiveController } from './balance-progressive.controller';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LigneEcriture, Ecriture, Compte])],
  controllers: [BalanceProgressiveController],
  providers: [BalanceProgressiveService],
  exports: [BalanceProgressiveService],
})
export class BalanceProgressiveModule {}
