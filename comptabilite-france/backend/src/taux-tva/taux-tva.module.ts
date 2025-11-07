import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TauxTVA } from './taux-tva.entity';
import { TauxTVAController } from './taux-tva.controller';
import { TauxTVAService } from './taux-tva.service';

@Module({
  imports: [TypeOrmModule.forFeature([TauxTVA])],
  controllers: [TauxTVAController],
  providers: [TauxTVAService],
  exports: [TauxTVAService],
})
export class TauxTVAModule {}
