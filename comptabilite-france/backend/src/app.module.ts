import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EntreprisesModule } from './entreprises/entreprises.module';
import { EcrituresModule } from './ecritures/ecritures.module';
import { ComptesModule } from './comptes/comptes.module';
import { BalanceModule } from './balance/balance.module';
import { BalanceProgressiveModule } from './balance-progressive/balance-progressive.module';
import { BilanModule } from './bilan/bilan.module';
import { CompteResultatModule } from './compte-resultat/compte-resultat.module';
import { GrandLivreModule } from './grand-livre/grand-livre.module';
import { JournauxModule } from './journaux/journaux.module';
import { FECModule } from './fec/fec.module';
import { ExercicesModule } from './exercices/exercices.module';
import { LibelleCompteMapModule } from './libelle-compte-maps/libelle-compte-map.module';
import { BackupModule } from './backup/backup.module';
import { BalancesFournisseursModule } from './balances-fournisseurs/balances-fournisseurs.module';
import { EtatsModule } from './etats/etats.module';
import { ExportModule } from './export/export.module';
import { ScriptsModule } from './scripts/scripts.module';
import { TauxTVAModule } from './taux-tva/taux-tva.module';
import { FacturesModule } from './factures/factures.module';
import { UploadsModule } from './uploads/uploads.module';
import { WebSocketClientModule } from './websocket-client/websocket-client.module';
import { ConfigBackendModule } from './config-backend/config-backend.module';
import { DiagnosticController } from './diagnostic/diagnostic.controller';
import { LicensesModule } from './licenses/licenses.module';
// import { TvaDeclarationModule } from './tva-declaration/tva-declaration.module';
import { Journal } from './journaux/journal.entity';
import { Exercice } from './exercices/exercice.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DB_PATH || 'data/comptabilite.sqlite',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // En dev uniquement !
      logging: false, // Désactivé pour réduire le bruit dans les logs
    }),
    TypeOrmModule.forFeature([Journal, Exercice]),
    EntreprisesModule,
    ExercicesModule,
    EcrituresModule,
    ComptesModule,
    BalanceModule,
    BalanceProgressiveModule,
    BilanModule,
    CompteResultatModule,
    GrandLivreModule,
    JournauxModule,
    FECModule,
    LibelleCompteMapModule,
    BackupModule,
    BalancesFournisseursModule,
    EtatsModule,
    ExportModule,
    ScriptsModule,
    TauxTVAModule,
    FacturesModule,
    UploadsModule,
    WebSocketClientModule,
    ConfigBackendModule,
    LicensesModule,
    // TvaDeclarationModule,
  ],
  controllers: [AppController, DiagnosticController],
  providers: [AppService],
})
export class AppModule {}
