
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cours } from './entities/cours.entity.js';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private coursRepository: Repository<Cours>,
  ) {}

  // Ajouter un cours
  async create(data: Partial<Cours>) {
    const cours = this.coursRepository.create(data);
    return this.coursRepository.save(cours);
  }

  // Afficher tous les cours
  findAll() {
    return this.coursRepository.find();
  }

  // Afficher un cours par son ID
  async findOne(id: number) {
    const cours = await this.coursRepository.findOne({
      where: { id },
    });

    if (!cours) {
      throw new NotFoundException('Cours introuvable');
    }

    return cours;
  }

  // Modifier un cours
  async update(id: number, data: Partial<Cours>) {
    const cours = await this.findOne(id);

    Object.assign(cours, data);

    return this.coursRepository.save(cours);
  }

  // Supprimer un cours
  async remove(id: number) {
    const cours = await this.findOne(id);

    await this.coursRepository.remove(cours);

    return { message: 'Cours supprimé avec succès' };
  }
}
