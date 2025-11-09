import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

export enum LicenseStatus {
  TRIAL = 'trial',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

export enum LicensePlan {
  FREE = 'free',
  BASIC = 'basic',
  PRO = 'pro',
}

@Entity('licenses')
export class License {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, (user) => user.licenses)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({
    type: 'enum',
    enum: LicenseStatus,
    default: LicenseStatus.TRIAL,
  })
  status: LicenseStatus;

  @Column({
    type: 'enum',
    enum: LicensePlan,
    default: LicensePlan.FREE,
  })
  plan: LicensePlan;

  @Column({ nullable: true })
  expiresAt: Date;

  @Column({ nullable: true })
  activatedAt: Date;

  @Column({ nullable: true })
  cancelledAt: Date;

  // Clé machine pour signature HMAC
  @Column({ nullable: true })
  machineKey: string;

  // Métadonnées pour le monitoring
  @Column({ nullable: true })
  lastPingAt: Date;

  @Column({ nullable: true })
  appVersion: string;

  @Column({ nullable: true })
  os: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
