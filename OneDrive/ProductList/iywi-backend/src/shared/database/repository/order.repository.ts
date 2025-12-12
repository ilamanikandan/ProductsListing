import { OrderPersistence } from '@persistence/order.persistence';
import { BaseRepository } from './base.repository';
import { DataSource } from 'typeorm';
import { TransactionHelper } from '../helper';
import { OrderMapper } from '../mapper/order.mapper';
import { OrderType, OrderStatus } from 'src/order/order.type';

export class OrderRepository extends BaseRepository<OrderPersistence> {
  protected model = OrderPersistence;

  constructor(dataSource: DataSource, transactionHepler: TransactionHelper) {
    super(dataSource, transactionHepler);
  }

  async createOrder(data: {
    userId: string;
    orderItems: Array<{
      productId: string;
      productName: string;
      productImage: string;
      price: number;
      quantity: number;
    }>;
    totalAmount: number;
    status: OrderStatus;
  }): Promise<OrderType> {
    const repo = this.getDBRepository();

    const order = repo.create({
      userId: data.userId,
      totalAmount: data.totalAmount,
      status: data.status,
      orderItems: data.orderItems.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        productImage: item.productImage,
        price: item.price,
        quantity: item.quantity,
      })),
    });

    const saved = await repo.save(order);
    return OrderMapper.toDomain(saved);
  }

  async findById(id: string, userId: string): Promise<OrderType | null> {
    const repo = this.getDBRepository();
    const where: any = { id };
    if (userId) {
      where.userId = userId;
    }
    const entity = await repo.findOne({
      where,
      relations: ['orderItems'],
    });
    return entity ? OrderMapper.toDomain(entity) : null;
  }

  async findByUserId(userId: string): Promise<OrderType[]> {
    const repo = this.getDBRepository();
    const entities = await repo.find({
      where: { userId },
      relations: ['orderItems'],
      order: { createdAt: 'DESC' },
    });
    return entities.map(OrderMapper.toDomain);
  }

  async findAll(): Promise<OrderType[]> {
    const repo = this.getDBRepository();
    const entities = await repo.find({
      relations: ['orderItems', 'user'],
      order: { createdAt: 'DESC' },
    });
    return entities.map(OrderMapper.toDomain);
  }

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
    const repo = this.getDBRepository();
    await repo.update(orderId, { status });
  }

  async save(order: OrderPersistence): Promise<OrderPersistence> {
    const repo = this.getDBRepository();
    return repo.save(order);
  }
}
