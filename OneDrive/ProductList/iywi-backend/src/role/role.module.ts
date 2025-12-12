import { Module } from '@nestjs/common';
import { SharedModule } from '@shared';
import { RoleController } from './role.controller';
import { RoleService } from './role.service';

@Module({
  controllers: [RoleController],
  exports: [RoleService],
  imports: [SharedModule],
  providers: [RoleService],
})
export class RoleModule {}
