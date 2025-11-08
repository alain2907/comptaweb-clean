import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('facture_counters')
export class FactureCounter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  entreprise_id: number;

  @Column()
  exercice_id: number;

  @Column({ default: 1 })
  dernier_numero: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}
