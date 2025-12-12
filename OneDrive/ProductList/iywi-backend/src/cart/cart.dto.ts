import { ResponseProperty, DtoProperty } from '@decorator';
import { SAMPLE_UUID, SAMPLE_NAME, SAMPLE_DECIMAL } from '@constant';

export class AddToCartDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  productId: string;

  @DtoProperty({ type: 'Number', min: 1 })
  quantity: number;
}

export class UpdateCartItemDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  productId: string;

  @DtoProperty({ type: 'Number', min: 1 })
  quantity: number;
}

export class RemoveFromCartDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  productId: string;
}

export class CartItemResponseDto {
  @ResponseProperty(SAMPLE_UUID)
  readonly id: string;

  @ResponseProperty(SAMPLE_UUID)
  readonly productId: string;

  @ResponseProperty(SAMPLE_NAME)
  readonly name: string;

  @ResponseProperty(SAMPLE_DECIMAL)
  readonly price: number;

  @ResponseProperty('https://example.com/image.jpg')
  readonly image: string;

  @ResponseProperty(1)
  readonly quantity: number;

  @ResponseProperty(SAMPLE_DECIMAL)
  readonly totalPrice: number;

  constructor(partial: Partial<CartItemResponseDto>) {
    Object.assign(this, partial);
  }
}

export class CartResponseDto {
  @ResponseProperty(SAMPLE_UUID)
  readonly userId: string;

  @ResponseProperty([])
  readonly Data: CartItemResponseDto[];

  @ResponseProperty(0)
  readonly totalItems: number;

  @ResponseProperty(SAMPLE_DECIMAL)
  readonly totalPrice: number;

  @ResponseProperty(new Date())
  readonly updatedAt: Date;

  constructor(partial: Partial<CartResponseDto>) {
    Object.assign(this, partial);
  }
}

export class DecreaseCartItemDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  productId: string;

  @DtoProperty({ type: 'Number', min: 1 })
  decreaseBy: number;
}
