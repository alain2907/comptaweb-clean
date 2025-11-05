import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';

@Entity('journaux')
export class Journal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  entreprise_id: number;

  @ManyToOne(() => Entreprise)
  @JoinColumn({ name: 'entreprise_id' })
  entreprise: Entreprise;

  @Column({ type: 'varchar', length: 10 })
  code: string; // AC, VE, BQ, CA, OD

  @Column({ type: 'varchar', length: 100 })
  libelle: string; // Achats, Ventes, Banque, Caisse, Opérations Diverses

  @Column({ type: 'boolean', default: true })
  actif: boolean;

  @CreateDateColumn()
  date_creation: Date;
}
