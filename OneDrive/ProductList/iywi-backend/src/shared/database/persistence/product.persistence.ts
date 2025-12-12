import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CartPersistence } from './cart.persistence';
import { OrderItemPersistence } from './order-item.persistence';

@Entity('products')
export class ProductPersistence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'varchar' })
  image: string;

  @Column({ type: 'jsonb' })
  details: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => CartPersistence, (cart) => cart.product)
  cartItems: CartPersistence[];

  @OneToMany(() => OrderItemPersistence, (orderItem) => orderItem.product)
  orderItems: OrderItemPersistence[];
}
