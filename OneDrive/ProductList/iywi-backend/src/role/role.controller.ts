import { Api } from '@decorator';
import { Body, Controller } from '@nestjs/common';
import { AppError, UserPermission } from '@types';
import {
  CreateRoleDto,
  CreateRoleResponse,
  GetRoleListResponse,
} from './role.dto';
import { RoleService } from './role.service';

@Controller('role')
export class RoleController {
  constructor(private _roleService: RoleService) {}

  @Api({
    hasPermission: UserPermission.ManageUserRole,
    isPublic: false,
    path: '',
    verb: 'GET',
    disableCache: true,
    swaggerSuccessResponse: GetRoleListResponse,
  })
  async getUserRoles() {
    const result = await this._roleService.getUserRoles();
    if (result instanceof AppError) {
      throw result;
    }
    return new GetRoleListResponse(result.data, result.total);
  }

  @Api({
    isPublic: true,
    verb: 'POST',
    path: '',
    excludeFromSwagger: false,
    swaggerSuccessResponse: CreateRoleResponse,
  })
  async createUserRole(@Body() data: CreateRoleDto) {
    const result = await this._roleService.createUserRole(data);
    if (result instanceof AppError) {
      throw result;
    }

    return new CreateRoleResponse(result.id);
  }
}
