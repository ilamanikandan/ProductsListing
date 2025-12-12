import { Controller, Body, Req, UseGuards, Get, Param } from '@nestjs/common';
import { Api, Roles } from '@decorator';
import { OrderService } from './order.service';
import {
  CreateOrderDto,
  OrderResponseDto,
  OrderListResponseDto,
} from './order.dto';
import { JwtAuthGuard, RolesGuard } from 'src/auth/auth.util';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'POST',
    path: '',
    swaggerSuccessResponse: OrderResponseDto,
  })
  async createOrder(
    @Req() req: any,
    @Body() dto: CreateOrderDto,
  ): Promise<OrderResponseDto> {
    const userId: string = req.user.userId;
    const order = await this.orderService.createOrder(userId, dto);
    return new OrderResponseDto(order);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'GET',
    path: '',
    swaggerSuccessResponse: OrderListResponseDto,
  })
  async getUserOrders(@Req() req: any): Promise<OrderListResponseDto> {
    const userId: string = req.user.userId;
    const result = await this.orderService.getUserOrders(userId);
    return new OrderListResponseDto(
      result.orders.map((order) => new OrderResponseDto(order)),
      result.total,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'GET',
    path: ':id',
    swaggerSuccessResponse: OrderResponseDto,
  })
  async getOrder(
    @Req() req: any,
    @Param('id') id: string,
  ): Promise<OrderResponseDto> {
    const userId: string = req.user.userId;
    try {
      const order = await this.orderService.getOrder(userId, id);
      return new OrderResponseDto(order);
    } catch (error) {
      throw new Error('Order not found');
    }
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Api({
    isPublic: false,
    verb: 'GET',
    path: 'admin/all',
    swaggerSuccessResponse: OrderListResponseDto,
  })
  async getAllOrders(): Promise<OrderListResponseDto> {
    const result = await this.orderService.getAllOrders();
    return new OrderListResponseDto(
      result.orders.map((order) => new OrderResponseDto(order)),
      result.total,
    );
  }
}
