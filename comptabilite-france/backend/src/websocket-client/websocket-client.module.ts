import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WebSocketClientService } from './websocket-client.service';
import { EntreprisesModule } from '../entreprises/entreprises.module';
import { ExercicesModule } from '../exercices/exercices.module';
import { EcrituresModule } from '../ecritures/ecritures.module';
import { ComptesModule } from '../comptes/comptes.module';
import { EtatsModule } from '../etats/etats.module';
import { JournauxModule } from '../journaux/journaux.module';

@Module({
  imports: [
    ConfigModule,
    EntreprisesModule,
    ExercicesModule,
    EcrituresModule,
    ComptesModule,
    EtatsModule,
    JournauxModule,
  ],
  providers: [WebSocketClientService],
  exports: [WebSocketClientService],
})
export class WebSocketClientModule {}
