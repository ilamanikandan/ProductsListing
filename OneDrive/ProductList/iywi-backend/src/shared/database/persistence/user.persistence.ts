import { userRole } from 'src/user/user.type';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CartPersistence } from './cart.persistence';
import { OrderPersistence } from './order.persistence';

@Entity('user')
export class UserPersistence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', nullable: true })
  firstname: string | null;

  @Column({ type: 'varchar', nullable: true })
  lastname: string | null;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  password: string | null;

  @Column({
    type: 'enum',
    enum: userRole,
    default: userRole.Users,
  })
  role: userRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'varchar', nullable: true })
  resetToken: string | null;

  @Column({ nullable: true, type: 'timestamp' })
  resetTokenExpiry: Date | null;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ type: 'varchar', nullable: true })
  verificationToken: string | null;

  @Column({ nullable: true, type: 'timestamp' })
  verificationTokenExpiry: Date | null;

  // User has many Cart items
  @OneToMany(() => CartPersistence, (cart) => cart.user)
  cartItems: CartPersistence[];

  // RELATION: User has many Orders
  @OneToMany(() => OrderPersistence, (order) => order.user)
  orders: OrderPersistence[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
