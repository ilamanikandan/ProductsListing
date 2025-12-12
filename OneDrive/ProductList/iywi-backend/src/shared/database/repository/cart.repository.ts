import { CartPersistence } from '@persistence/cart.persistence';
import { BaseRepository } from './base.repository';
import { DataSource } from 'typeorm';
import { TransactionHelper } from '../helper';
import { CartMapper } from '../mapper/cart.mapper';
import { CartItemType } from 'src/cart/cart.type';

export class CartRepository extends BaseRepository<CartPersistence> {
  protected model = CartPersistence;

  constructor(dataSource: DataSource, transactionHepler: TransactionHelper) {
    super(dataSource, transactionHepler);
  }

  async createCartItem(data: {
    userId: string;
    productId: string;
    quantity: number;
  }): Promise<CartPersistence> {
    const repo = this.getDBRepository();
    const cartItem = repo.create(data);
    return repo.save(cartItem);
  }

  async findByUserAndProduct(
    userId: string,
    productId: string,
  ): Promise<CartPersistence | null> {
    const repo = this.getDBRepository();
    return repo.findOne({
      where: { userId, productId },
      relations: ['product'],
    });
  }

  async findUserCartItems(userId: string): Promise<CartItemType[]> {
    const repo = this.getDBRepository();
    const entities = await repo.find({
      where: { userId },
      relations: ['product'],
    });
    return entities.map(CartMapper.toDomain);
  }

  async clearUserCart(userId: string): Promise<void> {
    const repo = this.getDBRepository();
    await repo.delete({ userId });
  }

  async save(cartItem: CartPersistence): Promise<CartPersistence> {
    const repo = this.getDBRepository();
    return repo.save(cartItem);
  }

  async delete(id: string, userId: string): Promise<void> {
    const repo = this.getDBRepository();
    await repo.delete({ id, userId });
  }

  async findCartItemById(
    id: string,
    userId: string,
  ): Promise<CartPersistence | null> {
    const repo = this.getDBRepository();
    return repo.findOne({
      where: { id, userId },
      relations: ['product'],
    });
  }
}
