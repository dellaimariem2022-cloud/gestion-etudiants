
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CoursEtudiant } from './entities/cours-etudiant.entity.js';
import { Etudiant } from '../etudiants/entities/etudiant.entity.js';
import { Cours } from '../cours/entities/cours.entity.js';

@Injectable()
export class CoursEtudiantService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private inscriptionRepository: Repository<CoursEtudiant>,

    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,

    @InjectRepository(Cours)
    private coursRepository: Repository<Cours>,
  ) {}

  // Ajouter une inscription
  async create(data: {
    etudiantId: number;
    coursId: number;
    dateInscription: string;
  }) {
    const etudiant = await this.etudiantRepository.findOne({
      where: { id: data.etudiantId },
    });

    if (!etudiant) {
      throw new NotFoundException('Étudiant introuvable');
    }

    const cours = await this.coursRepository.findOne({
      where: { id: data.coursId },
    });

    if (!cours) {
      throw new NotFoundException('Cours introuvable');
    }

    const inscription = this.inscriptionRepository.create({
      dateInscription: data.dateInscription,
      etudiant,
      cours,
    });

    return this.inscriptionRepository.save(inscription);
  }

  // Afficher toutes les inscriptions
  
findAll() {
  return this.inscriptionRepository.find({
    relations: {
      etudiant: true,
      cours: true,
    },
  });
}


  // Afficher une inscription par ID
  async findOne(id: number) {
    
const inscription = await this.inscriptionRepository.findOne({
  where: { id },
  relations: {
    etudiant: true,
    cours: true,
  },
});


    if (!inscription) {
      throw new NotFoundException('Inscription introuvable');
    }

    return inscription;
  }

  // Modifier une inscription
  async update(
    id: number,
    data: {
      etudiantId?: number;
      coursId?: number;
      dateInscription?: string;
    },
  ) {
    const inscription = await this.findOne(id);

    if (data.etudiantId !== undefined) {
      const etudiant = await this.etudiantRepository.findOne({
        where: { id: data.etudiantId },
      });

      if (!etudiant) {
        throw new NotFoundException('Étudiant introuvable');
      }

      inscription.etudiant = etudiant;
    }

    if (data.coursId !== undefined) {
      const cours = await this.coursRepository.findOne({
        where: { id: data.coursId },
      });

      if (!cours) {
        throw new NotFoundException('Cours introuvable');
      }

      inscription.cours = cours;
    }

    if (data.dateInscription !== undefined) {
      inscription.dateInscription = data.dateInscription;
    }

    return this.inscriptionRepository.save(inscription);
  }

  // Supprimer une inscription
  async remove(id: number) {
    const inscription = await this.findOne(id);

    await this.inscriptionRepository.remove(inscription);

    return { message: 'Inscription supprimée avec succès' };
  }
}
