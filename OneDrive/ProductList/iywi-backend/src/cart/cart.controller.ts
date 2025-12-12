import { Controller, Body, Req, UseGuards, Delete } from '@nestjs/common';
import { Api, Roles } from '@decorator';
import { CartService } from './cart.service';
import {
  AddToCartDto,
  UpdateCartItemDto,
  RemoveFromCartDto,
  CartResponseDto,
  DecreaseCartItemDto,
} from './cart.dto';
import { JwtAuthGuard, RolesGuard } from 'src/auth/auth.util';

@Controller('cart')
export class CartController {
  getUserId: any;
  constructor(private readonly cartService: CartService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'GET',
    path: '',
    swaggerSuccessResponse: CartResponseDto,
  })
  async getCart(@Req() req: any): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.getCart(userId);
    return new CartResponseDto(cart);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'POST',
    path: 'add',
    swaggerSuccessResponse: CartResponseDto,
  })
  async addToCart(
    @Req() req: any,
    @Body() dto: AddToCartDto,
  ): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.addToCart(userId, dto);
    return new CartResponseDto(cart);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'PUT',
    path: 'update',
    swaggerSuccessResponse: CartResponseDto,
  })
  async updateCartItem(
    @Req() req: any,
    @Body() dto: UpdateCartItemDto,
  ): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.updateCartItem(userId, dto);
    return new CartResponseDto(cart);
  }
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'PUT',
    path: 'decrease',
    swaggerSuccessResponse: CartResponseDto,
  })
  async decreaseCartItem(
    @Req() req: any,
    @Body() dto: DecreaseCartItemDto,
  ): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.decreaseCartItem(userId, dto);
    return new CartResponseDto(cart);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'DELETE',
    path: 'remove',
    swaggerSuccessResponse: CartResponseDto,
  })
  async removeFromCart(
    @Req() req: any,
    @Body() dto: RemoveFromCartDto,
  ): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.removeFromCart(userId, dto);
    return new CartResponseDto(cart);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'DELETE',
    path: 'clear',
    swaggerSuccessResponse: CartResponseDto,
  })
  async clearCart(@Req() req: any): Promise<CartResponseDto> {
    const userId: string = req.user.userId;
    const cart = await this.cartService.clearCart(userId);
    return new CartResponseDto(cart);
  }
}
