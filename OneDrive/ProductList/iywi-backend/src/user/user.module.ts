import { Module } from '@nestjs/common';
import { RoleModule } from '@role';
import { SharedModule } from '@shared';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  controllers: [UserController],
  exports: [UserService],
  imports: [SharedModule, RoleModule],
  providers: [UserService],
})
export class UserModule {}
