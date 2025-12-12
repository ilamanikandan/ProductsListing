import { ProductPersistence } from '@persistence/product.persistence';
import { BaseRepository } from './base.repository';
import { DataSource } from 'typeorm';
import { TransactionHelper } from '../helper';
import { ProductMapper } from '../mapper/product.mapper';
import { ProductType, FindProductSpecs } from 'src/product/product.type';

export class ProductRepository extends BaseRepository<ProductPersistence> {
  protected model = ProductPersistence;

  constructor(dataSource: DataSource, transactionHepler: TransactionHelper) {
    super(dataSource, transactionHepler);
  }

  async save(product: ProductType): Promise<ProductType> {
    const repo = this.getDBRepository();
    const persistence = ProductMapper.toPersistence(product);
    const saved = await repo.save(persistence);
    return ProductMapper.toDomain(saved);
  }

  async findById(id: string): Promise<ProductType | null> {
    const repo = this.getDBRepository();
    const entity = await repo.findOne({ where: { id } });
    return entity ? ProductMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<ProductType[]> {
    const repo = this.getDBRepository();
    const entities = await repo.find({
      order: { createdAt: 'DESC' },
    });
    return entities.map(ProductMapper.toDomain);
  }

  async delete(id: string): Promise<void> {
    const repo = this.getDBRepository();
    await repo.delete(id);
  }

  async findMany(specs: FindProductSpecs): Promise<ProductType[]> {
    const repo = this.getDBRepository();
    const where: any = {};

    if (specs.productId) {
      where.id = specs.productId;
    }

    if (specs.productIds && specs.productIds.length > 0) {
      where.id = specs.productIds;
    }

    const entities = await repo.find({ where });
    return entities.map(ProductMapper.toDomain);
  }
}
