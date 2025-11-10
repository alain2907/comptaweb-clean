import { Module } from '@nestjs/common';
import { ClientGateway } from './client.gateway';
import { GatewayService } from './gateway.service';

@Module({
  providers: [ClientGateway, GatewayService],
  exports: [ClientGateway, GatewayService],
})
export class GatewayModule {}
