import { UserPersistence } from '@persistence/user.persistence';
import { BaseRepository } from './base.repository';
import { DataSource } from 'typeorm';
import { TransactionHelper } from '../helper';
import { UserMapper } from '../mapper/user.mapper';
import { UserType } from 'src/user/user.type';

export class UserRepository extends BaseRepository<UserPersistence> {
  protected model = UserPersistence;

  constructor(dataSource: DataSource, transactionHepler: TransactionHelper) {
    super(dataSource, transactionHepler);
  }

  async save(user: UserType): Promise<UserType> {
    const repo = this.getDBRepository();
    const persistence = UserMapper.toPersistence(user);
    const saved = await repo.save(persistence);
    return UserMapper.toDomain(saved);
  }

  async update(id: string, updates: Partial<UserType>): Promise<void> {
    const repo = this.getDBRepository();
    await repo.update(id, updates);
  }

  async findByEmail(email: string): Promise<UserType | null> {
    const repo = this.getDBRepository();
    const entity = await repo.findOne({ where: { email } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findByVerification(token: string): Promise<UserType | null> {
    const repo = this.getDBRepository();
    const entity = await repo.findOne({ where: { verificationToken: token } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findByResetToken(token: string): Promise<UserType | null> {
    const repo = this.getDBRepository();
    const entity = await repo.findOne({ where: { resetToken: token } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findById(id: string): Promise<UserType | null> {
    const repo = this.getDBRepository();
    const entity = await repo.findOne({ where: { id } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findAllUsers(): Promise<UserType[]> {
    const repo = this.getDBRepository();
    const entities = await repo.find({
      order: { createdAt: 'DESC' },
    });
    return entities.map(UserMapper.toDomain);
  }

  async findUserWithCart(userId: string): Promise<UserPersistence | null> {
    const repo = this.getDBRepository();
    return repo.findOne({
      where: { id: userId },
      relations: ['cartItems', 'cartItems.product'],
    });
  }

  async findUserWithOrders(userId: string): Promise<UserPersistence | null> {
    const repo = this.getDBRepository();
    return repo.findOne({
      where: { id: userId },
      relations: ['orders', 'orders.orderItems'],
    });
  }
}
