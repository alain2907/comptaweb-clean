import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';

@Entity('comptes')
export class Compte {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  entreprise_id: number;

  @ManyToOne(() => Entreprise)
  @JoinColumn({ name: 'entreprise_id' })
  entreprise: Entreprise;

  @Column({ type: 'varchar', length: 20 })
  numero_compte: string;

  @Column({ type: 'varchar', length: 255 })
  libelle: string;

  @Column({ type: 'boolean', default: true })
  actif: boolean;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  taux_tva: number | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  compte_charge: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  compte_tva: string | null;

  @CreateDateColumn()
  date_creation: Date;
}
