import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum LicenseStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  EXPIRED = 'expired',
  TRIAL = 'trial'
}

@Entity('licenses')
export class License {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  firebase_uid: string;

  @Column()
  email: string;

  @Column({
    type: 'varchar',
    default: LicenseStatus.TRIAL
  })
  status: LicenseStatus;

  @Column({ type: 'date', nullable: true })
  expiration_date: string;

  @Column({ type: 'date', nullable: true })
  last_payment_date: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  monthly_price: number;

  @Column({ type: 'int', default: 0 })
  max_entreprises: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
