import { ResponseProperty, DtoProperty } from '@decorator';
import {
  SAMPLE_UUID,
  SAMPLE_NAME,
  SAMPLE_DESCRIPTION,
  SAMPLE_DECIMAL,
} from '@constant';

export class CreateProductDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  name: string;

  @DtoProperty({ type: 'String', isNotEmpty: true })
  description: string;

  @DtoProperty({ type: 'Number', min: 0 })
  price: number;

  // @DtoProperty({ type: 'String' })
  // image: string;

  @DtoProperty({ type: 'String', isArray: true })
  details: string[];
}

export class UpdateProductDto {
  @DtoProperty({ type: 'String', isOptional: true })
  name?: string;

  @DtoProperty({ type: 'String', isOptional: true })
  description?: string;

  @DtoProperty({ type: 'Number', min: 0, isOptional: true })
  price?: number;

  // @DtoProperty({ type: 'String', isOptional: true })
  // image?: string;

  @DtoProperty({ type: 'String', isArray: true, isOptional: true })
  details?: string[];
}

export class ProductResponseDto {
  @ResponseProperty(SAMPLE_UUID)
  readonly id: string;

  @ResponseProperty(SAMPLE_NAME)
  readonly name: string;

  @ResponseProperty(SAMPLE_DESCRIPTION)
  readonly description: string;

  @ResponseProperty(SAMPLE_DECIMAL)
  readonly price: number;

  @ResponseProperty('https://example.com/image.jpg')
  readonly image: string;

  @ResponseProperty(['Detail 1', 'Detail 2'])
  readonly details: string[];

  @ResponseProperty(new Date())
  readonly createdAt: Date;

  @ResponseProperty(new Date())
  readonly updatedAt: Date;

  constructor(partial: Partial<ProductResponseDto>) {
    Object.assign(this, partial);
  }
}

export class ProductListResponseDto {
  @ResponseProperty([
    {
      id: SAMPLE_UUID,
      name: SAMPLE_NAME,
      description: SAMPLE_DESCRIPTION,
      price: SAMPLE_DECIMAL,
      image: 'https://example.com/image.jpg',
    },
  ])
  readonly Data: ProductResponseDto[];

  @ResponseProperty(10)
  readonly total: number;

  constructor(Data: ProductResponseDto[], total: number) {
    this.Data = Data;
    this.total = total;
  }
}
