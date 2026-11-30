import { ApiProperty } from '@nestjs/swagger';

export class CreateEtudiantDto {
  @ApiProperty({
    example: 'Ahmed Ben Ali',
    description: 'Nom complet de l’étudiant',
  })
  nom!: string;

  @ApiProperty({
    example: 'ahmed@gmail.com',
    description: 'Adresse email de l’étudiant',
  })
  email!: string;
}