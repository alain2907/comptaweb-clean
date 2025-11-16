import { Module, Global } from '@nestjs/common';
import { AppConfigService } from './app-config.service';

/**
 * Module de configuration global
 * Disponible dans toute l'application sans import explicite
 */
@Global()
@Module({
  providers: [AppConfigService],
  exports: [AppConfigService],
})
export class AppConfigModule {}
