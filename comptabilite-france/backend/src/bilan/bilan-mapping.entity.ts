import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('bilan_mapping')
export class BilanMapping {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 20 })
  section: string; // 'ACTIF' ou 'PASSIF'

  @Column({ type: 'varchar', length: 255 })
  ligne_libelle: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  compte_debut: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  compte_fin: string;

  @Column({ type: 'text', nullable: true })
  comptes_specifiques: string; // JSON array de comptes spécifiques

  @Column({ type: 'int' })
  ordre_affichage: number;

  @Column({ type: 'int', default: 1 })
  niveau: number; // 1 = titre, 2 = sous-total, 3 = ligne détail

  @Column({ type: 'varchar', length: 50, nullable: true })
  code_poste: string; // Code du poste PCG (ex: "AA", "AB", etc.)

  @Column({ type: 'varchar', length: 10, nullable: true })
  code_cerfa: string; // Code officiel CERFA 2050-SD/2051-SD (ex: "AA", "AB", "DA", etc.)

  @Column({ type: 'boolean', default: true })
  actif: boolean;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
