import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WebSocketClientService } from './websocket-client.service';
import { EntreprisesModule } from '../entreprises/entreprises.module';
import { ExercicesModule } from '../exercices/exercices.module';
import { EcrituresModule } from '../ecritures/ecritures.module';
import { ComptesModule } from '../comptes/comptes.module';
import { BalanceModule } from '../balance/balance.module';
import { BalanceProgressiveModule } from '../balance-progressive/balance-progressive.module';
import { GrandLivreModule } from '../grand-livre/grand-livre.module';
import { EtatsModule } from '../etats/etats.module';
import { JournauxModule } from '../journaux/journaux.module';
import { TauxTVAModule } from '../taux-tva/taux-tva.module';
import { FECModule } from '../fec/fec.module';
import { FacturesModule } from '../factures/factures.module';
import { LibelleCompteMapModule } from '../libelle-compte-maps/libelle-compte-map.module';
import { BilanModule } from '../bilan/bilan.module';
import { CompteResultatModule } from '../compte-resultat/compte-resultat.module';

@Module({
  imports: [
    ConfigModule,
    EntreprisesModule,
    ExercicesModule,
    EcrituresModule,
    ComptesModule,
    BalanceModule,
    BalanceProgressiveModule,
    GrandLivreModule,
    EtatsModule,
    JournauxModule,
    TauxTVAModule,
    FECModule,
    FacturesModule,
    LibelleCompteMapModule,
    BilanModule,
    CompteResultatModule,
  ],
  providers: [WebSocketClientService],
  exports: [WebSocketClientService],
})
export class WebSocketClientModule {}
