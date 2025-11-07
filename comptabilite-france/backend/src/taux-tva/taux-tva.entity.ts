import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';

@Entity('taux_tva')
export class TauxTVA {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  entreprise_id: number;

  @ManyToOne(() => Entreprise)
  @JoinColumn({ name: 'entreprise_id' })
  entreprise: Entreprise;

  @Column({ type: 'varchar', length: 100 })
  libelle: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  taux: number;

  @Column({ type: 'varchar', length: 20 })
  type: string; // 'collectee' ou 'deductible'

  @Column({ type: 'boolean', default: true })
  actif: boolean;

  @CreateDateColumn()
  date_creation: Date;
}
