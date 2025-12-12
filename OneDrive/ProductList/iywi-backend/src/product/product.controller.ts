import {
  Controller,
  Body,
  Param,
  Delete,
  Post,
  Put,
  UseInterceptors,
  UseGuards,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Api, Roles } from '@decorator';
import { ProductService } from './product.service';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
  ProductListResponseDto,
} from './product.dto';
import { JwtAuthGuard, RolesGuard } from 'src/auth/auth.util';
import { ProductNotFoundError } from './product.error';
import { FileUploadService } from 'src/shared/file-upload/file-upload.service';

@Controller('products')
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  // Admin only - Create product
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post('')
  @UseInterceptors(FileInterceptor('image'))
  @Api({
    isPublic: false,
    verb: 'POST',
    path: '',
    swaggerSuccessResponse: ProductResponseDto,
  })
  async createProduct(
    @Body() dto: any, // Use 'any' temporarily to debug what's coming in
    @UploadedFile() image: Express.Multer.File,
  ): Promise<ProductResponseDto> {
    // console.log('📥 Raw body received:', dto);
    // console.log('📥 Image received:', image ? {
    //   originalname: image.originalname,
    //   mimetype: image.mimetype,
    //   size: image.size
    // } : 'No image');

    if (!image) {
      throw new BadRequestException('Product image is required');
    }

    // Parse the FormData manually
    const createProductDto: CreateProductDto = {
      name: dto.name,
      description: dto.description,
      price: parseFloat(dto.price),
      details: this.parseDetailsFromFormData(dto),
    };

    console.log('📝 Parsed DTO:', createProductDto);

    const imagePath = await this.fileUploadService.uploadProductImage(image);
    const result = await this.productService.createProduct({
      ...createProductDto,
      image: imagePath,
    });

    return new ProductResponseDto(result);
  }

  private parseDetailsFromFormData(dto: any): string[] {
    const details: string[] = [];

    // Handle different FormData formats
    if (Array.isArray(dto.details)) {
      return dto.details;
    }

    // Handle repeated field format: details[0], details[1], etc.
    Object.keys(dto).forEach((key) => {
      if (key.startsWith('details[') && key.endsWith(']')) {
        details.push(dto[key]);
      }
    });

    // If no array format found, try to parse as single field
    if (details.length === 0 && dto.details) {
      if (typeof dto.details === 'string') {
        // Try to parse as JSON array, or split by newlines
        try {
          const parsed = JSON.parse(dto.details);
          if (Array.isArray(parsed)) {
            return parsed;
          }
        } catch {
          // If not JSON, split by newlines for textarea input
          return dto.details
            .split('\n')
            .filter((detail: string) => detail.trim() !== '');
        }
      }
    }

    return details;
  }

  // Public - Get all products (for listing page)
  @Api({
    isPublic: true,
    verb: 'GET',
    path: '',
    swaggerSuccessResponse: ProductListResponseDto,
  })
  async getAllProducts(): Promise<ProductListResponseDto> {
    const result = await this.productService.getAllProducts();
    return new ProductListResponseDto(
      result.Data.map((product) => new ProductResponseDto(product)),
      result.total,
    );
  }

  // Public - Get single product (for details page)
  @Api({
    isPublic: true,
    verb: 'GET',
    path: ':id',
    swaggerSuccessResponse: ProductResponseDto,
    swaggerRequestErrors: [ProductNotFoundError],
  })
  async getProduct(@Param('id') id: string): Promise<ProductResponseDto> {
    const result = await this.productService.getProductById(id);
    return new ProductResponseDto(result);
  }

  // Admin only - Update product
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':id')
  @UseInterceptors(FileInterceptor('image'))
  @Api({
    isPublic: false,
    verb: 'PUT',
    path: ':id',
    swaggerSuccessResponse: ProductResponseDto,
    swaggerRequestErrors: [ProductNotFoundError],
  })
  async updateProduct(
    @Param('id') id: string,
    @Body() dto: any,
    @UploadedFile() image?: Express.Multer.File,
  ): Promise<ProductResponseDto> {
    console.log('📥 Update - Raw body received:', dto);
    console.log(
      '📥 Update - Image received:',
      image
        ? {
            originalname: image.originalname,
            mimetype: image.mimetype,
            size: image.size,
          }
        : 'No image',
    );

    let imagePath: string | undefined;

    // Parse the FormData manually for update
    const updateProductDto: UpdateProductDto = {
      name: dto.name,
      description: dto.description,
      price: dto.price ? parseFloat(dto.price) : undefined,
      details: this.parseDetailsFromFormData(dto),
    };

    console.log('📝 Update - Parsed DTO:', updateProductDto);

    if (image) {
      // Get current product to delete old image
      const existingProduct = await this.productService.getProductById(id);
      if (existingProduct.image) {
        await this.fileUploadService.deleteProductImage(existingProduct.image);
      }

      imagePath = await this.fileUploadService.uploadProductImage(image);
    }

    const result = await this.productService.updateProduct(id, {
      ...updateProductDto,
      ...(imagePath && { image: imagePath }),
    });
    return new ProductResponseDto(result);
  }

  // Admin only - Delete product
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Api({
    isPublic: false,
    verb: 'DELETE',
    path: ':id',
    swaggerSuccessResponse: null,
    swaggerRequestErrors: [ProductNotFoundError],
  })
  async deleteProduct(@Param('id') id: string): Promise<void> {
    // Get product first to delete associated image
    const existingProduct = await this.productService.getProductById(id);
    if (existingProduct.image) {
      await this.fileUploadService.deleteProductImage(existingProduct.image);
    }

    await this.productService.deleteProduct(id);
  }
}
