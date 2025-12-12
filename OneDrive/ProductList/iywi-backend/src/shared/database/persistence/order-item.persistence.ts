import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrderPersistence } from './order.persistence';
import { ProductPersistence } from './product.persistence';

@Entity('order_items')
export class OrderItemPersistence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'varchar' })
  productName: string;

  @Column({ type: 'varchar' })
  productImage: string;

  @ManyToOne(() => OrderPersistence, (order) => order.orderItems, {
    onDelete: 'CASCADE',
  })
  order: OrderPersistence;

  @Column({ type: 'uuid' })
  orderId: string;

  @ManyToOne(() => ProductPersistence, (product) => product.orderItems)
  product: ProductPersistence;

  @Column({ type: 'uuid' })
  productId: string;
}
