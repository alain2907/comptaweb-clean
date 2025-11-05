import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ecriture } from './ecriture.entity';
import { LigneEcriture } from './ligne-ecriture.entity';
import { EcrituresController } from './ecritures.controller';
import { EcrituresService } from './ecritures.service';
import { ComptesModule } from '../comptes/comptes.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ecriture, LigneEcriture]),
    ComptesModule,
  ],
  controllers: [EcrituresController],
  providers: [EcrituresService],
  exports: [EcrituresService],
})
export class EcrituresModule {}
