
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

import { CoursEtudiantService } from './cours-etudiant.service.js';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto.js';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto.js';
@Controller('cours-etudiant')
export class CoursEtudiantController {
  constructor(
    private readonly coursEtudiantService: CoursEtudiantService,
  ) {}

  // Ajouter une inscription
  @Post()
create(@Body() data: CreateCoursEtudiantDto) {
  return this.coursEtudiantService.create(data);
}

  // Afficher toutes les inscriptions
  @Get()
  findAll() {
    return this.coursEtudiantService.findAll();
  }

  // Afficher une inscription par ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.findOne(id);
  }

  // Modifier une inscription
  @Patch(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() data: UpdateCoursEtudiantDto,
) {
  return this.coursEtudiantService.update(id, data);
}

  // Supprimer une inscription
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.remove(id);
  }
}
