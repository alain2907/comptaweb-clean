import { Module, DynamicModule } from '@nestjs/common';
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

@Module({})
export class AppModule {
  static typeOrmEnabled = false; // Variable globale pour tracking

  static forRoot(): DynamicModule {
    const imports: any[] = [
      ConfigModule.forRoot({
        isGlobal: true,
        ignoreEnvFile: process.env.NODE_ENV === 'production',
      }),
      GatewayModule,
      ProxyModule,
    ];

    // Ajouter TypeORM uniquement si ENABLE_DATABASE=true explicitement
    if (process.env.ENABLE_DATABASE === 'true') {
      console.log('✅ TypeORM activé - Base de données détectée');
      AppModule.typeOrmEnabled = true;
      imports.push(
        TypeOrmModule.forRootAsync({
          useFactory: () => {
            console.log('🔍 NODE_ENV=', process.env.NODE_ENV);
            console.log('🔍 DATABASE_URL présent?', !!process.env.DATABASE_URL);

            const useUrl = !!process.env.DATABASE_URL;

            if (useUrl) {
              console.log('✅ Connexion PostgreSQL via DATABASE_URL (Railway)');
              return {
                type: 'postgres' as const,
                url: process.env.DATABASE_URL,
                entities: [User, License],
                synchronize: true,
                logging: true,
                connectTimeoutMS: 30000,
                ssl: false,
              };
            } else {
              console.log('⚠️  Connexion PostgreSQL locale (dev)');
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
        TypeOrmModule.forFeature([User, License]),
        AuthModule,
      );
    } else {
      console.log('⚠️  TypeORM désactivé - Mode Gateway WebSocket uniquement');
      AppModule.typeOrmEnabled = false;
    }

    return {
      module: AppModule,
      imports,
      controllers: [AppController],
      providers: [AppService],
    };
  }
}
