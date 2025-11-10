import { Module } from '@nestjs/common';
import { ProxyController } from './proxy.controller';
import { GatewayModule } from '../gateway/gateway.module';

@Module({
  imports: [GatewayModule],
  controllers: [ProxyController],
})
export class ProxyModule {}
