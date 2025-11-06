import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';

@Entity('libelle_compte_maps')
@Index(['entreprise', 'libelle'], { unique: true })
export class LibelleCompteMap {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Entreprise)
  @JoinColumn({ name: 'entreprise_id' })
  entreprise: Entreprise;

  @Column({ type: 'int' })
  entreprise_id: number;

  @Column({ type: 'varchar', length: 255 })
  libelle: string;

  @Column({ type: 'varchar', length: 20 })
  numero_compte: string;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
