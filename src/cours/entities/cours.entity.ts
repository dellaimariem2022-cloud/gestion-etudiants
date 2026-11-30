
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity.js';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nom!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @OneToMany(
    () => CoursEtudiant,
    (inscription) => inscription.cours,
  )
  inscriptions!: Relation<CoursEtudiant[]>;
}
