import { OnDomainEvent } from '@decorator';
import { DomainEvent, IntergrationEvent, RoleCreatedEvent } from '@events';
import { LogService } from '@logger';
import { Injectable } from '@nestjs/common';
import { EventService, RoleRepository, TransactionHelper } from '@shared';
import { AppError } from '@types';
import { CreateRoleDto } from './role.dto';
import { RoleNotFoundError } from './role.error';
import { FindRoleSpecs, Role } from './role.type';

@Injectable()
export class RoleService {
  private _logger = new LogService(RoleService.name);

  constructor(
    private _roleRepo: RoleRepository,
    private _eventService: EventService,
    private _transactionHelper: TransactionHelper,
  ) {}

  find = async (specs: FindRoleSpecs) => {
    const getResult = await this._roleRepo.findOne(specs);
    if (!getResult) {
      return new RoleNotFoundError();
    }
    return getResult;
  };

  findMany = async (spec: FindRoleSpecs) => {
    const getResult = await this._roleRepo.findMany(spec);
    return getResult;
  };

  save = async (role: Role) => {
    const saveResult = await this._roleRepo.save(role);
    return saveResult;
  };

  delete = async (spec: FindRoleSpecs) => {
    const getResult = await this._roleRepo.delete(spec);
    return getResult;
  };

  createUserRole = async (params: CreateRoleDto) => {
    return await this._transactionHelper.start(async () => {
      // Check role already exists in Role table
      const specs = new FindRoleSpecs().setRole(params.role);
      const existingRole = await this.find(specs);
      let role: Role;
      if (existingRole instanceof Role) {
        role = existingRole;
      } else {
        const roleResult = await Role.createNewRole(params);
        role = roleResult;
      }

      const savedRole = await this.save(role);
      if (savedRole instanceof AppError) {
        return savedRole;
      }

      this._eventService.emitIntegrationEvent(
        IntergrationEvent.RoleCreated,
        new RoleCreatedEvent(role),
      );
      return savedRole;
    });
  };

  getUserRoles = async () => {
    // Fetch all the roles
    const specs = new FindRoleSpecs();
    return await this.findMany(specs);
  };

  fetchUserRoleById = async (roleId: string) => {
    const specs = new FindRoleSpecs().setRoleId(roleId);
    return await this.find(specs);
  };

  @OnDomainEvent(DomainEvent.DeleteRole)
  async deleteRole(params: { roleIds: string[] }) {
    const { roleIds } = params;
    const specs = new FindRoleSpecs().setRoleIdList(roleIds);
    // Hard delete role
    return await this.delete(specs);
  }
}
