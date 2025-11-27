import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('status')
  getStatus() {
    const userId = process.env.USER_ID || null;
    const dbPath = process.env.DB_PATH || path.join(process.env.HOME || '', 'Documents/ComptabiliteFrance/database.sqlite');
    const hasDatabase = fs.existsSync(dbPath);

    return {
      userId,
      hasDatabase,
      configured: !!(userId && hasDatabase),
      dbPath,
    };
  }

  @Post('init-data')
  async initData() {
    return await this.appService.initData();
  }

  @Get('logs')
  getLogs() {
    const logsDir = path.join(os.homedir(), 'Library/Logs/ComptabiliteFrance');
    const logs = {
      install: '',
      backend: '',
      backendError: '',
    };

    try {
      const installLogPath = path.join(logsDir, 'install.log');
      if (fs.existsSync(installLogPath)) {
        logs.install = fs.readFileSync(installLogPath, 'utf-8');
      }
    } catch (e) {
      logs.install = `Erreur lecture: ${e.message}`;
    }

    try {
      const backendLogPath = path.join(logsDir, 'backend.log');
      if (fs.existsSync(backendLogPath)) {
        const content = fs.readFileSync(backendLogPath, 'utf-8');
        // Garder seulement les 500 dernières lignes
        logs.backend = content.split('\n').slice(-500).join('\n');
      }
    } catch (e) {
      logs.backend = `Erreur lecture: ${e.message}`;
    }

    try {
      const errorLogPath = path.join(logsDir, 'backend-error.log');
      if (fs.existsSync(errorLogPath)) {
        const content = fs.readFileSync(errorLogPath, 'utf-8');
        // Garder seulement les 500 dernières lignes
        logs.backendError = content.split('\n').slice(-500).join('\n');
      }
    } catch (e) {
      logs.backendError = `Erreur lecture: ${e.message}`;
    }

    return logs;
  }
}
