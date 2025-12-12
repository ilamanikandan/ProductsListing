import { CartPersistence } from '@persistence/cart.persistence';
import { CartItemType } from 'src/cart/cart.type';

export class CartMapper {
  static toDomain(entity: CartPersistence): CartItemType {
    return new CartItemType({
      id: entity.id,
      productId: entity.productId,
      name: entity.product.name,
      price: parseFloat(entity.product.price.toString()),
      image: entity.product.image,
      quantity: entity.quantity,
    });
  }

  static toPersistence(domain: CartItemType, userId: string): CartPersistence {
    const entity = new CartPersistence();
    entity.userId = userId;
    entity.productId = domain.productId;
    entity.quantity = domain.quantity;
    return entity;
  }

  static toDto(entity: CartPersistence): any {
    return {
      id: entity.id,
      productId: entity.productId,
      name: entity.product.name,
      price: parseFloat(entity.product.price.toString()),
      image: entity.product.image,
      quantity: entity.quantity,
      totalPrice: parseFloat(entity.product.price.toString()) * entity.quantity,
    };
  }
}
