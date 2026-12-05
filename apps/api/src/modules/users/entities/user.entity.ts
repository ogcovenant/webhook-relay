import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../shared/database/entities/base.entity.js';

@Entity('users')
export class User extends BaseEntity {
  @Index()
  @Column({ name: 'first_name', type: 'varchar', nullable: false })
  firstname: string;

  @Column({ name: 'last_name', type: 'varchar', nullable: true })
  lastname: string | null;

  @Column({ type: 'varchar', nullable: false, unique: true })
  email: string;

  @Column({
    name: 'password_hash',
    type: 'varchar',
    nullable: false,
    select: false,
  })
  passwordHash: string;

  @Column({ name: 'is_email_verified', type: 'boolean', default: false })
  isEmailVerified: boolean;

  @Column({ name: 'last_login_at', type: 'timestamptz', nullable: true })
  lastLoginAt: Date | null;
}
