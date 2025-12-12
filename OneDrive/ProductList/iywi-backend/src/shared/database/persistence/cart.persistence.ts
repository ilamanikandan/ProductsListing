import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserPersistence } from './user.persistence';
import { ProductPersistence } from './product.persistence';

@Entity('cart_items')
export class CartPersistence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => UserPersistence, (user) => user.cartItems, {
    onDelete: 'CASCADE',
  })
  user: UserPersistence;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => ProductPersistence, (product) => product.cartItems, {
    onDelete: 'CASCADE',
    eager: true,
  })
  product: ProductPersistence;

  @Column({ type: 'uuid' })
  productId: string;
}
