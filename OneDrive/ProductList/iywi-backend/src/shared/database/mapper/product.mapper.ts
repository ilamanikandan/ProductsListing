import { ProductPersistence } from '@persistence/product.persistence';
import { ProductType } from 'src/product/product.type';

export class ProductMapper {
  static toDomain(entity: ProductPersistence): ProductType {
    return new ProductType({
      id: entity.id,
      name: entity.name,
      description: entity.description,
      price: parseFloat(entity.price.toString()),
      image: entity.image,
      details: entity.details,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toPersistence(domain: ProductType): ProductPersistence {
    const entity = new ProductPersistence();
    if (domain.id) {
      entity.id = domain.id;
    }

    entity.name = domain.name;
    entity.description = domain.description;
    entity.price = domain.price;
    entity.image = domain.image;
    entity.details = domain.details;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    return entity;
  }

  static toDto(entity: ProductPersistence): any {
    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      price: parseFloat(entity.price.toString()),
      image: entity.image,
      details: entity.details,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
