import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { AppModule } from './app.module';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Backend Cloud - WebSocket Gateway',
      mode: AppModule.typeOrmEnabled ? 'with-database' : 'gateway-only'
    };
  }
}
