import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { ApiTags } from '@nestjs/swagger';

import { CoursService } from './cours.service.js';
import { Cours } from './entities/cours.entity.js';
import { CreateCoursDto } from './dto/create-cours.dto.js';
import { UpdateCoursDto } from './dto/update-cours.dto.js';
@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  // Ajouter un cours
  @Post()
  create(@Body() data: CreateCoursDto) {
    return this.coursService.create(data);
  }

  // Afficher tous les cours
  @Get()
  findAll() {
    return this.coursService.findAll();
  }

  // Afficher un cours par ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.findOne(id);
  }

  // Modifier un cours
  @Patch(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() data: UpdateCoursDto,
) {
  return this.coursService.update(id, data);
}

  // Supprimer un cours
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.remove(id);
  }
}