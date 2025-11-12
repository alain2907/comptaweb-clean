import { Module } from '@nestjs/common';
import { ConfigBackendController } from './config-backend.controller';
import { ConfigBackendService } from './config-backend.service';

@Module({
  controllers: [ConfigBackendController],
  providers: [ConfigBackendService],
  exports: [ConfigBackendService],
})
export class ConfigBackendModule {}
