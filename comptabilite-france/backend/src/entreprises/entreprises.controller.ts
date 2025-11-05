import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { EntreprisesService } from './entreprises.service';
import { CreateEntrepriseDto } from './dto/create-entreprise.dto';
import { UpdateEntrepriseDto } from './dto/update-entreprise.dto';
import { Entreprise } from './entreprise.entity';

@Controller('entreprises')
export class EntreprisesController {
  constructor(private readonly entreprisesService: EntreprisesService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() createEntrepriseDto: CreateEntrepriseDto): Promise<Entreprise> {
    return this.entreprisesService.create(createEntrepriseDto);
  }

  @Get()
  findAll(): Promise<Entreprise[]> {
    return this.entreprisesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Entreprise> {
    return this.entreprisesService.findOne(+id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  update(
    @Param('id') id: string,
    @Body() updateEntrepriseDto: UpdateEntrepriseDto,
  ): Promise<Entreprise> {
    return this.entreprisesService.update(+id, updateEntrepriseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.entreprisesService.remove(+id);
  }
}
