import { ApiProperty } from '@nestjs/swagger';

export class CreateCoursDto {
  @ApiProperty({
    example: 'NestJS',
    description: 'Nom du cours',
  })
  nom!: string;

  @ApiProperty({
    example: 'Développement backend avec NestJS',
    description: 'Description du cours',
  })
  description!: string;
}