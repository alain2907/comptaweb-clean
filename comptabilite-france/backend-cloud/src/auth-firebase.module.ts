import { Module } from '@nestjs/common';
import { AppConfigModule } from './infra/config/app-config.module';
import { FirebaseAdminClient } from './infra/clients/firebase-admin.client';
import { FirebaseAuthService } from './infra/services/firebase-auth.service';
import { FirebaseAuthGuard } from './presentation/guards/firebase-auth.guard';
import { VerifyUserUseCase } from './application/use-cases/verify-user.use-case';
import { AuthController } from './presentation/controllers/auth.controller';
import { AUTH_SERVICE_TOKEN } from './domain/ports/auth.port';

/**
 * ✅ Module Auth Firebase (Clean Architecture)
 *
 * Contraintes Railway RESPECTÉES:
 * - AppConfigModule : SEUL module qui lit process.env
 * - FirebaseAdminClient : Client Firebase dans infra/clients
 * - FirebaseAuthService : Implémentation du port IAuthService
 * - VerifyUserUseCase : Logique métier dans application/
 * - AuthController : Présentation HTTP
 * - FirebaseAuthGuard : Guard utilisant l'interface IAuthService
 *
 * Pas de process.env nulle part sauf dans AppConfigService ✅
 */
@Module({
  imports: [AppConfigModule], // Config centralisée
  providers: [
    // Infrastructure
    FirebaseAdminClient,
    {
      provide: AUTH_SERVICE_TOKEN,
      useClass: FirebaseAuthService, // Injection du port
    },

    // Application
    VerifyUserUseCase,

    // Presentation
    FirebaseAuthGuard,
  ],
  controllers: [AuthController],
  exports: [
    FirebaseAuthGuard, // Export pour utilisation dans d'autres modules
    AUTH_SERVICE_TOKEN,
  ],
})
export class AuthFirebaseModule {}
