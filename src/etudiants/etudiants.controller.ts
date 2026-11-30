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

import { ApiBody, ApiTags } from '@nestjs/swagger';

import { EtudiantsService } from './etudiants.service.js';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { Etudiant } from './entities/etudiant.entity.js';

@ApiTags('Etudiants')
@Controller('etudiants')
export class EtudiantsController {
  constructor(private readonly etudiantsService: EtudiantsService) {}

  // Ajouter un étudiant
  @Post()
  create(@Body() data: CreateEtudiantDto) {
    return this.etudiantsService.create(data);
  }

  // Afficher tous les étudiants
  @Get()
  findAll() {
    return this.etudiantsService.findAll();
  }

  // Afficher un étudiant par ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantsService.findOne(id);
  }

  // Modifier un étudiant
  @Patch(':id')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nom: { type: 'string', example: 'Ahmed Ben Salah' },
        email: { type: 'string', example: 'ahmed@gmail.com' },
      },
    },
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Etudiant>,
  ) {
    return this.etudiantsService.update(id, data);
  }

  // Supprimer un étudiant
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantsService.remove(id);
  }
}