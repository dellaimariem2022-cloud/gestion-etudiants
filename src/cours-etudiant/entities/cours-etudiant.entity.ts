
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';

import { Etudiant } from '../../etudiants/entities/etudiant.entity.js';
import { Cours } from '../../cours/entities/cours.entity.js';

@Entity('cours_etudiant')
export class CoursEtudiant {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'date' })
  dateInscription!: string;

  @ManyToOne(
    () => Etudiant,
    (etudiant) => etudiant.inscriptions,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'etudiantId' })
  etudiant!: Relation<Etudiant>;

  @ManyToOne(
    () => Cours,
    (cours) => cours.inscriptions,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'coursId' })
  cours!: Relation<Cours>;
}
