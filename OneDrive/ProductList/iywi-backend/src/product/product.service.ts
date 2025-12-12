import { Injectable } from '@nestjs/common';
import { ProductRepository } from 'src/shared/database/repository/product.repository';
import { FileUploadService } from 'src/shared/file-upload/file-upload.service'; // Add this import
import { CreateProductDto, UpdateProductDto } from './product.dto';
import { ProductType } from './product.type';
import { ProductNotFoundError } from './product.error';

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepo: ProductRepository,
    private readonly fileUploadService: FileUploadService, // Inject FileUploadService
  ) {}

  async createProduct(
    dto: CreateProductDto & { image: string },
  ): Promise<ProductType> {
    const product = new ProductType({
      name: dto.name,
      description: dto.description,
      price: dto.price,
      image: dto.image, // This stores just the filename
      details: dto.details,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const savedProduct = await this.productRepo.save(product);
    return savedProduct;
  }

  async getAllProducts(): Promise<{ Data: ProductType[]; total: number }> {
    const products = await this.productRepo.findAll();

    // Convert all image filenames to full URLs
    const productsWithUrls = products.map((product) => {
      if (product.image && !product.image.startsWith('http')) {
        // Convert filename to full URL
        product.image = this.fileUploadService.getImageUrl(product.image);
      }
      return product;
    });

    return {
      Data: productsWithUrls,
      total: products.length,
    };
  }

  async getProductById(id: string): Promise<ProductType> {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new ProductNotFoundError();
    }

    // Convert stored filename to full URL
    if (product.image && !product.image.startsWith('http')) {
      product.image = this.fileUploadService.getImageUrl(product.image);
    }

    return product;
  }

  async updateProduct(
    id: string,
    dto: UpdateProductDto & { image?: string },
  ): Promise<ProductType> {
    const existingProduct = await this.productRepo.findById(id);
    if (!existingProduct) {
      throw new ProductNotFoundError();
    }

    // Update only provided fields
    if (dto.name !== undefined) existingProduct.name = dto.name;
    if (dto.description !== undefined)
      existingProduct.description = dto.description;
    if (dto.price !== undefined) existingProduct.price = dto.price;
    if (dto.image !== undefined) existingProduct.image = dto.image;
    if (dto.details !== undefined) existingProduct.details = dto.details;

    existingProduct.updatedAt = new Date();

    const updatedProduct = await this.productRepo.save(existingProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new ProductNotFoundError();
    }

    // Delete associated image file
    if (product.image) {
      await this.fileUploadService.deleteProductImage(product.image);
    }

    await this.productRepo.delete(id);
  }
}
