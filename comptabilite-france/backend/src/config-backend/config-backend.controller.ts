import { Controller, Post, Get, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigBackendService } from './config-backend.service';

@Controller('config-backend')
export class ConfigBackendController {
  constructor(private readonly configService: ConfigBackendService) {}

  @Get('status')
  async getStatus() {
    return this.configService.getConnectionStatus();
  }

  @Post('configure')
  async configure(@Body() body: { firebaseUid: string }) {
    const { firebaseUid } = body;

    if (!firebaseUid || firebaseUid.trim() === '') {
      throw new HttpException('Firebase UID requis', HttpStatus.BAD_REQUEST);
    }

    try {
      await this.configService.updateUserConfig(firebaseUid);
      return {
        success: true,
        message: 'Configuration mise à jour. Le backend va redémarrer...',
        firebaseUid,
      };
    } catch (error) {
      throw new HttpException(
        `Erreur lors de la configuration: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('restart')
  async restart() {
    try {
      await this.configService.restartBackend();
      return {
        success: true,
        message: 'Backend en cours de redémarrage...',
      };
    } catch (error) {
      throw new HttpException(
        `Erreur lors du redémarrage: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
