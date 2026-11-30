
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Etudiant } from './entities/etudiant.entity.js';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,
  ) {}

  // Ajouter un étudiant
  async create(data: Partial<Etudiant>) {
    const existe = await this.etudiantRepository.findOne({
      where: { email: data.email },
    });

    if (existe) {
      throw new ConflictException('Cet email existe déjà');
    }

    const etudiant = this.etudiantRepository.create(data);
    return this.etudiantRepository.save(etudiant);
  }

  // Afficher tous les étudiants
  findAll() {
    return this.etudiantRepository.find();
  }

  // Afficher un étudiant par son ID
  async findOne(id: number) {
    const etudiant = await this.etudiantRepository.findOne({
      where: { id },
    });

    if (!etudiant) {
      throw new NotFoundException('Étudiant introuvable');
    }

    return etudiant;
  }

  // Modifier un étudiant
  async update(id: number, data: Partial<Etudiant>) {
    const etudiant = await this.findOne(id);

    if (data.email && data.email !== etudiant.email) {
      const existe = await this.etudiantRepository.findOne({
        where: { email: data.email },
      });

      if (existe) {
        throw new ConflictException('Cet email existe déjà');
      }
    }

    Object.assign(etudiant, data);
    return this.etudiantRepository.save(etudiant);
  }

  // Supprimer un étudiant
  async remove(id: number) {
    const etudiant = await this.findOne(id);
    await this.etudiantRepository.remove(etudiant);

    return { message: 'Étudiant supprimé avec succès' };
  }
}
