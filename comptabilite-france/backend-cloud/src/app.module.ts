import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { GatewayModule } from './gateway/gateway.module';
import { ProxyModule } from './proxy/proxy.module';
import { User } from './users/user.entity';
import { License } from './licenses/license.entity';
import * as crypto from 'crypto';

// Fix pour TypeORM + Node 18 : crypto doit être global
if (!global.crypto) {
  (global as any).crypto = crypto;
}

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // En production, ignore les fichiers .env locaux
      ignoreEnvFile: process.env.NODE_ENV === 'production',
    }),
    TypeOrmModule.forFeature([User, License]),
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        // Logs de diagnostic
        console.log('🔍 NODE_ENV=', process.env.NODE_ENV);
        console.log('🔍 DATABASE_URL présent?', !!process.env.DATABASE_URL);
        console.log('🔍 DATABASE_URL=', process.env.DATABASE_URL?.substring(0, 50) + '...');

        const useUrl = !!process.env.DATABASE_URL;

        if (useUrl) {
          // Production Railway : utilise DATABASE_URL
          console.log('✅ Connexion PostgreSQL via DATABASE_URL (Railway)');
          return {
            type: 'postgres' as const,
            url: process.env.DATABASE_URL,
            entities: [User, License],
            synchronize: true, // Activer temporairement pour créer les tables
            logging: true, // Activer les logs pour debug
            connectTimeoutMS: 30000, // 30 secondes de timeout
            ssl: false, // URL interne Railway => pas de SSL
          };
        } else {
          // Dev local : fallback sur variables individuelles
          console.log('⚠️  Connexion PostgreSQL locale (dev) - DB_HOST=', process.env.DB_HOST);
          return {
            type: 'postgres' as const,
            host: process.env.DB_HOST || 'localhost',
            port: +(process.env.DB_PORT || 5432),
            username: process.env.DB_USER || 'postgres',
            password: process.env.DB_PASSWORD || 'postgres',
            database: process.env.DB_NAME || 'postgres',
            entities: [User, License],
            synchronize: true,
            logging: false,
          };
        }
      },
    }),
    AuthModule,
    GatewayModule,
    ProxyModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
