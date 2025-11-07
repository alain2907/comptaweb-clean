import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalancesFournisseursController } from './balances-fournisseurs.controller';
import { BalancesFournisseursService } from './balances-fournisseurs.service';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Exercice } from '../exercices/exercice.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LigneEcriture, Exercice])],
  controllers: [BalancesFournisseursController],
  providers: [BalancesFournisseursService],
  exports: [BalancesFournisseursService],
})
export class BalancesFournisseursModule {}
