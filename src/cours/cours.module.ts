
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CoursController } from './cours.controller.js';
import { CoursService } from './cours.service.js';
import { Cours } from './entities/cours.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Cours])],
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}
