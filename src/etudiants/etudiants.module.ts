
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EtudiantsController } from './etudiants.controller.js';
import { EtudiantsService } from './etudiants.service.js';
import { Etudiant } from './entities/etudiant.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Etudiant])],
  controllers: [EtudiantsController],
  providers: [EtudiantsService],
})
export class EtudiantsModule {}
