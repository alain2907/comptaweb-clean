import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibelleCompteMap } from './libelle-compte-map.entity';
import { LibelleCompteMapController } from './libelle-compte-map.controller';
import { LibelleCompteMapService } from './libelle-compte-map.service';

@Module({
  imports: [TypeOrmModule.forFeature([LibelleCompteMap])],
  controllers: [LibelleCompteMapController],
  providers: [LibelleCompteMapService],
  exports: [LibelleCompteMapService],
})
export class LibelleCompteMapModule {}
