import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Compte } from './compte.entity';
import { ComptesController } from './comptes.controller';
import { ComptesService } from './comptes.service';

@Module({
  imports: [TypeOrmModule.forFeature([Compte])],
  controllers: [ComptesController],
  providers: [ComptesService],
  exports: [ComptesService],
})
export class ComptesModule {}
