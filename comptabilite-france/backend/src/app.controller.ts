import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import * as fs from 'fs';
import * as path from 'path';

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
}
