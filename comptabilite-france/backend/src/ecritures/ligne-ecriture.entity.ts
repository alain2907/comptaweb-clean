import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Ecriture } from './ecriture.entity';

@Entity('lignes_ecriture')
export class LigneEcriture {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  ecriture_id: number;

  @ManyToOne(() => Ecriture, (ecriture) => ecriture.lignes)
  @JoinColumn({ name: 'ecriture_id' })
  ecriture: Ecriture;

  @Column({ type: 'varchar', length: 20 })
  numero_compte: string; // Ex: 411, 701, 512

  @Column({ type: 'varchar', length: 255 })
  libelle_compte: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  debit: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  credit: number;
}
