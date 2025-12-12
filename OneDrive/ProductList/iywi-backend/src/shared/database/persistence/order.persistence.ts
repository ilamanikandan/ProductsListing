import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserPersistence } from './user.persistence';
import { OrderItemPersistence } from './order-item.persistence';

@Entity('orders')
export class OrderPersistence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ type: 'varchar', default: 'pending' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => UserPersistence, (user) => user.orders, {
    onDelete: 'CASCADE',
  })
  user: UserPersistence;

  @Column({ type: 'uuid' })
  userId: string;

  @OneToMany(() => OrderItemPersistence, (orderItem) => orderItem.order, {
    cascade: true,
    eager: true,
  })
  orderItems: OrderItemPersistence[];
}
