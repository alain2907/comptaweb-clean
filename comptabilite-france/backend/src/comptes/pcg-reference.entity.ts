import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

/**
 * Plan Comptable Général de référence
 * Table partagée par toutes les entreprises
 * Source: PCG 2014-03 v2017-01-01
 */
@Entity('pcg_reference')
export class PcgReference {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  numero_compte: string;

  @Column({ length: 255 })
  libelle: string;

  @Column({ length: 20, nullable: true })
  niveau: string; // abrégé, base, étendu
}
