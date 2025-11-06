import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ExercicesService } from './exercices.service';
import { Exercice } from './exercice.entity';

@Controller('exercices')
export class ExercicesController {
  constructor(private readonly exercicesService: ExercicesService) {}

  @Post()
  create(@Body() exercice: Partial<Exercice>) {
    return this.exercicesService.create(exercice);
  }

  @Get()
  findAll() {
    return this.exercicesService.findAll();
  }

  @Get('entreprise/:entrepriseId')
  findByEntreprise(@Param('entrepriseId') entrepriseId: string) {
    return this.exercicesService.findByEntreprise(+entrepriseId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.exercicesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() exercice: Partial<Exercice>) {
    return this.exercicesService.update(+id, exercice);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exercicesService.remove(+id);
  }
}
