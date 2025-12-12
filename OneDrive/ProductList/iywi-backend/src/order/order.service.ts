import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { UserRepository } from 'src/shared/database/repository/user.repository';
import { ProductRepository } from 'src/shared/database/repository/product.repository';
import { OrderRepository } from 'src/shared/database/repository/order.repository';
import { CartRepository } from 'src/shared/database/repository/cart.repository';
import { FileUploadService } from 'src/shared/file-upload/file-upload.service';
import { CreateOrderDto } from './order.dto';
import { OrderType, OrderStatus, OrderItemType } from './order.type';
import { UserNotFoundError } from 'src/user/user.error';
import { OrderCreatedEvent } from 'src/shared/email/email.service';
import {
  InvalidProductSelectionError,
  OrderIdUndefinedError,
  OrderNotFoundAfterCreationError,
  OrderNotFoundError,
  UserIdUndefinedError,
} from './order.error';

@Injectable()
export class OrderService {
  constructor(
    private readonly usersRepo: UserRepository,
    private readonly productRepo: ProductRepository,
    private readonly orderRepo: OrderRepository,
    private readonly cartRepo: CartRepository,
    private readonly eventEmitter: EventEmitter2,
    private readonly fileUploadService: FileUploadService, // Injected FileUploadService
  ) {}

  async createOrder(userId: string, dto: CreateOrderDto): Promise<OrderType> {
    const user = await this.usersRepo.findById(userId);
    if (!user) throw new UserNotFoundError();

    const cartItems = await this.cartRepo.findUserCartItems(userId);
    const selectedCartItems = cartItems.filter((item) =>
      dto.productIds.includes(item.productId),
    );

    if (selectedCartItems.length === 0) {
      throw new InvalidProductSelectionError();
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const cartItem of selectedCartItems) {
      const product = await this.productRepo.findById(cartItem.productId);
      if (!product || !product.id) continue;

      const itemTotal = product.price * cartItem.quantity;
      totalAmount += itemTotal;

      // Fix product image URL
      let productImage = product.image;
      if (productImage && !productImage.startsWith('http')) {
        productImage = this.fileUploadService.getImageUrl(productImage);
      }

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: productImage, // Use the fixed URL
        price: product.price,
        quantity: cartItem.quantity,
      });
    }

    const order = await this.orderRepo.createOrder({
      userId,
      orderItems,
      totalAmount,
      status: OrderStatus.PENDING,
    });

    // Remove items from cart
    for (const cartItem of selectedCartItems) {
      await this.cartRepo.delete(cartItem.id, userId);
    }

    if (!user.id) {
      throw new UserIdUndefinedError();
    }

    // Emit order created event
    this.eventEmitter.emit(
      'order.created',
      new OrderCreatedEvent(order, {
        id: user.id,
        email: user.email,
        firstName: user.firstname || '',
        lastName: user.lastname || '',
      }),
    );

    if (!order.id) {
      throw new OrderIdUndefinedError();
    }

    // Update order status to confirmed
    await this.orderRepo.updateOrderStatus(order.id, OrderStatus.CONFIRMED);

    const foundOrder = await this.orderRepo.findById(order.id!, userId);
    if (!foundOrder) {
      throw new OrderNotFoundAfterCreationError();
    }

    // Fix image URLs in the returned order
    return this.fixOrderImageUrls(foundOrder);
  }

  async getUserOrders(
    userId: string,
  ): Promise<{ orders: OrderType[]; total: number }> {
    const orders = await this.orderRepo.findByUserId(userId);

    // Fix image URLs in all orders
    const fixedOrders = orders.map((order) => this.fixOrderImageUrls(order));

    return {
      orders: fixedOrders,
      total: fixedOrders.length,
    };
  }

  async getOrder(userId: string, orderId: string): Promise<OrderType> {
    const order = await this.orderRepo.findById(orderId, userId);
    if (!order) {
      throw new OrderNotFoundError();
    }

    // Fix image URLs for single order
    return this.fixOrderImageUrls(order);
  }

  async getAllOrders(): Promise<{ orders: OrderType[]; total: number }> {
    const orders = await this.orderRepo.findAll();

    // Fix image URLs for all orders (admin view)
    const fixedOrders = orders.map((order) => this.fixOrderImageUrls(order));

    return {
      orders: fixedOrders,
      total: fixedOrders.length,
    };
  }

  /**
   * Helper method to fix image URLs in order items
   */
  private fixOrderImageUrls(order: OrderType): OrderType {
    if (order.items && Array.isArray(order.items)) {
      const fixedItems = order.items.map((item) => {
        // Since OrderItemType is a class with private properties,
        // we need to create a new instance with the updated image
        const fixedImage =
          item.image && !item.image.startsWith('http')
            ? this.fileUploadService.getImageUrl(item.image)
            : item.image;

        return new OrderItemType({
          productId: item.productId,
          name: item.name,
          price: item.price,
          image: fixedImage,
          quantity: item.quantity,
        });
      });

      return new OrderType({
        id: order.id,
        userId: order.userId,
        items: fixedItems,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      });
    }
    return order;
  }
}
