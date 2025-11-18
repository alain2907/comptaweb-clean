import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';
import { Compte } from '../comptes/compte.entity';
import { BalanceController } from './balance.controller';
import { BalanceService } from './balance.service';

@Module({
  imports: [TypeOrmModule.forFeature([LigneEcriture, Ecriture, Compte])],
  controllers: [BalanceController],
  providers: [BalanceService],
  exports: [BalanceService],
})
export class BalanceModule {}
