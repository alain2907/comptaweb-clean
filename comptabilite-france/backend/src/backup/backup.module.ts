import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BackupController } from './backup.controller';
import { BackupService } from './backup.service';
import { Ecriture } from '../ecritures/ecriture.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ecriture])],
  controllers: [BackupController],
  providers: [BackupService],
})
export class BackupModule {}
