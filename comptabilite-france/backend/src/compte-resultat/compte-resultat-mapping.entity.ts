import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('compte_resultat_mapping')
export class CompteResultatMapping {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 20 })
  section: string; // 'CHARGES' ou 'PRODUITS' ou 'RESULTAT'

  @Column({ type: 'varchar', length: 255 })
  ligne_libelle: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  compte_debut: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  compte_fin: string;

  @Column({ type: 'text', nullable: true })
  comptes_specifiques: string; // JSON array de comptes spécifiques ou formules de calcul

  @Column({ type: 'int' })
  ordre_affichage: number;

  @Column({ type: 'int', default: 1 })
  niveau: number; // 1 = titre, 2 = sous-total/total, 3 = ligne détail

  @Column({ type: 'varchar', length: 50, nullable: true })
  code_poste: string; // Code du poste (ex: "FA", "FB", etc.)

  @Column({ type: 'varchar', length: 10, nullable: true })
  code_cerfa: string; // Code officiel CERFA 2052-SD/2053-SD (ex: "FA", "FB", "FR", etc.)

  @Column({ type: 'varchar', length: 50, nullable: true })
  categorie: string; // 'EXPLOITATION', 'FINANCIER', 'EXCEPTIONNEL', 'IMPOTS', 'RESULTAT'

  @Column({ type: 'boolean', default: true })
  actif: boolean;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
