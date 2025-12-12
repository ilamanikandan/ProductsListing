import { OrderPersistence } from '@persistence/order.persistence';
import { OrderType, OrderItemType, OrderStatus } from 'src/order/order.type';

export class OrderMapper {
  static toDomain(entity: OrderPersistence): OrderType {
    return new OrderType({
      id: entity.id,
      userId: entity.userId,
      items: entity.orderItems.map(
        (item) =>
          new OrderItemType({
            productId: item.productId,
            name: item.productName,
            price: parseFloat(item.price.toString()),
            image: item.productImage,
            quantity: item.quantity,
          }),
      ),
      totalAmount: parseFloat(entity.totalAmount.toString()),
      status: entity.status as OrderStatus,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toDto(entity: OrderPersistence): any {
    return {
      id: entity.id,
      userId: entity.userId,
      items: entity.orderItems.map((item) => ({
        productId: item.productId,
        name: item.productName,
        price: parseFloat(item.price.toString()),
        image: item.productImage,
        quantity: item.quantity,
        totalPrice: parseFloat(item.price.toString()) * item.quantity,
      })),
      totalAmount: parseFloat(entity.totalAmount.toString()),
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
