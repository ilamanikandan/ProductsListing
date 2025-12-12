import { AppExceptionFilter, HttpExceptionFilter } from '@filter';
import { LoggingInterceptor } from '@interceptor';
import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { SharedModule } from '@shared';

import { AuthModule } from './auth';
import { HealthModule } from './health';
import { RoleModule } from './role';
import { UserModule } from './user';
import { ProductModule } from './product/product.module';
import { CartModule } from './cart/cart.module';
import { OrderModule } from './order/order.module';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_FILTER,
      useClass: AppExceptionFilter,
    },
  ],
  imports: [
    SharedModule,
    UserModule,
    ProductModule,
    CartModule,
    OrderModule,
    HealthModule,
    AuthModule,
    RoleModule,
    ScheduleModule.forRoot(),
    EventEmitterModule.forRoot(),
  ],
})
export class MainModule {}
