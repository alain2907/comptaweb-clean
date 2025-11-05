import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JournauxController } from './journaux.controller';
import { JournauxService } from './journaux.service';
import { Journal } from './journal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Journal])],
  controllers: [JournauxController],
  providers: [JournauxService],
  exports: [JournauxService],
})
export class JournauxModule {}
