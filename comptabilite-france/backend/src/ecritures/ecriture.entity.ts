import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Journal } from '../journaux/journal.entity';
import { Exercice } from '../exercices/exercice.entity';
import { LigneEcriture } from './ligne-ecriture.entity';

@Entity('ecritures')
export class Ecriture {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  journal_id: number;

  @ManyToOne(() => Journal)
  @JoinColumn({ name: 'journal_id' })
  journal: Journal;

  @Column({ type: 'int' })
  exercice_id: number;

  @ManyToOne(() => Exercice)
  @JoinColumn({ name: 'exercice_id' })
  exercice: Exercice;

  @Column({ type: 'date' })
  date_ecriture: Date;

  @Column({ type: 'varchar', length: 50 })
  numero_piece: string;

  @Column({ type: 'varchar', length: 255 })
  libelle: string;

  @OneToMany(() => LigneEcriture, (ligne) => ligne.ecriture, { cascade: true })
  lignes: LigneEcriture[];

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
