import { PartialType } from '@nestjs/swagger';
import { CreateCoursEtudiantDto } from './create-cours-etudiant.dto.js';

export class UpdateCoursEtudiantDto extends PartialType(
  CreateCoursEtudiantDto,
) {}