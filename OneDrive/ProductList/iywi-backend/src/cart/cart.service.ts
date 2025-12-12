import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/shared/database/repository/user.repository';
import { ProductRepository } from 'src/shared/database/repository/product.repository';
import { CartRepository } from 'src/shared/database/repository/cart.repository';
import {
  AddToCartDto,
  UpdateCartItemDto,
  RemoveFromCartDto,
  DecreaseCartItemDto,
} from './cart.dto';
import { CartType, CartItemType } from './cart.type';
import { UserNotFoundError } from 'src/user/user.error';
import { ProductNotFoundError } from 'src/product/product.error';
import { CartItemNotFoundError } from './cart.error';
import { FileUploadService } from 'src/shared/file-upload/file-upload.service';

@Injectable()
export class CartService {
  constructor(
    private readonly usersRepo: UserRepository,
    private readonly productRepo: ProductRepository,
    private readonly cartRepo: CartRepository,
    private readonly fileUploadService: FileUploadService,
  ) {}

  async getCart(userId: string): Promise<CartType> {
    const cartItems = await this.cartRepo.findUserCartItems(userId);

    // Fix image URLs for all cart items - JUST LIKE PRODUCT SERVICE DOES
    const fixedCartItems = cartItems.map((item) => {
      let imageUrl = item.image;

      // Convert stored filename to full URL - SAME LOGIC AS PRODUCT SERVICE
      if (imageUrl && !imageUrl.startsWith('http')) {
        imageUrl = this.fileUploadService.getImageUrl(imageUrl);
      }

      return new CartItemType({
        id: item.id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: imageUrl, // Use the fixed URL
        quantity: item.quantity,
      });
    });

    return new CartType({
      userId,
      Data: fixedCartItems,
      updatedAt: new Date(),
    });
  }

  async addToCart(userId: string, dto: AddToCartDto): Promise<CartType> {
    const user = await this.usersRepo.findById(userId);
    if (!user) throw new UserNotFoundError();

    const product = await this.productRepo.findById(dto.productId);
    if (!product) throw new ProductNotFoundError();

    const existingCartItem = await this.cartRepo.findByUserAndProduct(
      userId,
      dto.productId,
    );

    if (existingCartItem) {
      existingCartItem.quantity += dto.quantity;
      await this.cartRepo.save(existingCartItem);
    } else {
      await this.cartRepo.createCartItem({
        userId,
        productId: dto.productId,
        quantity: dto.quantity,
      });
    }

    return this.getCart(userId);
  }

  async updateCartItem(
    userId: string,
    dto: UpdateCartItemDto,
  ): Promise<CartType> {
    const cartItem = await this.cartRepo.findByUserAndProduct(
      userId,
      dto.productId,
    );
    if (!cartItem) throw new CartItemNotFoundError();

    if (dto.quantity <= 0) {
      await this.cartRepo.delete(cartItem.id, userId);
    } else {
      cartItem.quantity = dto.quantity;
      await this.cartRepo.save(cartItem);
    }

    return this.getCart(userId);
  }

  async decreaseCartItem(
    userId: string,
    dto: DecreaseCartItemDto,
  ): Promise<CartType> {
    const cartItem = await this.cartRepo.findByUserAndProduct(
      userId,
      dto.productId,
    );
    if (!cartItem) throw new CartItemNotFoundError();

    const newQuantity = cartItem.quantity - dto.decreaseBy;

    if (newQuantity <= 0) {
      await this.cartRepo.delete(cartItem.id, userId);
    } else {
      cartItem.quantity = newQuantity;
      await this.cartRepo.save(cartItem);
    }

    return this.getCart(userId);
  }

  async removeFromCart(
    userId: string,
    dto: RemoveFromCartDto,
  ): Promise<CartType> {
    const cartItem = await this.cartRepo.findByUserAndProduct(
      userId,
      dto.productId,
    );
    if (cartItem) {
      await this.cartRepo.delete(cartItem.id, userId);
    }

    return this.getCart(userId);
  }

  async clearCart(userId: string): Promise<CartType> {
    await this.cartRepo.clearUserCart(userId);
    return this.getCart(userId);
  }
}
