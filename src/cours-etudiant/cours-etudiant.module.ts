
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CoursEtudiantController } from './cours-etudiant.controller.js';
import { CoursEtudiantService } from './cours-etudiant.service.js';

import { CoursEtudiant } from './entities/cours-etudiant.entity.js';
import { Etudiant } from '../etudiants/entities/etudiant.entity.js';
import { Cours } from '../cours/entities/cours.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CoursEtudiant,
      Etudiant,
      Cours,
    ]),
  ],
  controllers: [CoursEtudiantController],
  providers: [CoursEtudiantService],
})
export class CoursEtudiantModule {}
