import { ResponseProperty, DtoProperty } from '@decorator';
import { SAMPLE_UUID, SAMPLE_NAME, SAMPLE_DECIMAL } from '@constant';
import { OrderStatus } from './order.type';

export class CreateOrderDto {
  @DtoProperty({ type: 'String', isArray: true })
  productIds: string[];
}

export class OrderItemResponseDto {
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

  constructor(partial: Partial<OrderItemResponseDto>) {
    Object.assign(this, partial);
  }
}

export class OrderResponseDto {
  @ResponseProperty(SAMPLE_UUID)
  readonly id: string;

  @ResponseProperty(SAMPLE_UUID)
  readonly userId: string;

  @ResponseProperty([])
  readonly Data: OrderItemResponseDto[];

  @ResponseProperty(SAMPLE_DECIMAL)
  readonly totalAmount: number;

  @ResponseProperty(OrderStatus.PENDING)
  readonly status: OrderStatus;

  @ResponseProperty(new Date())
  readonly createdAt: Date;

  @ResponseProperty(new Date())
  readonly updatedAt: Date;

  constructor(partial: Partial<OrderResponseDto>) {
    Object.assign(this, partial);
  }
}

export class OrderListResponseDto {
  @ResponseProperty([])
  readonly Data: OrderResponseDto[];

  @ResponseProperty(0)
  readonly total: number;

  constructor(Data: OrderResponseDto[], total: number) {
    this.Data = Data;
    this.total = total;
  }
}
