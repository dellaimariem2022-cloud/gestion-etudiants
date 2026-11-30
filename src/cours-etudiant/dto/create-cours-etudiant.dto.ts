import { ApiProperty } from '@nestjs/swagger';

export class CreateCoursEtudiantDto {
  @ApiProperty({
    example: 2,
    description: "Identifiant de l'étudiant",
  })
  etudiantId!: number;

  @ApiProperty({
    example: 1,
    description: 'Identifiant du cours',
  })
  coursId!: number;

  @ApiProperty({
    example: '2026-11-30',
    description: "Date d'inscription",
  })
  dateInscription!: string;
}