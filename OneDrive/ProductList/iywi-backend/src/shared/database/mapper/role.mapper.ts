import { RolePersistence } from '@persistence/role.persistence';
import { Role } from '@role/types';
import { UserPermission } from '@types';

export class RoleMapper {
  static toDomain(data: RolePersistence): Role {
    return Role.create({
      id: data.id,
      role: data.role,
      permissionList: new Set(data.permissionList as UserPermission[]),
      status: data.status,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
    });
  }

  static toPersistence(data: Role): RolePersistence {
    const role = new RolePersistence();
    Object.assign(role, {
      id: data.id,
      role: data.role,
      permissionList: Array.from(data.permissionList),
      status: data.status,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
    });
    return role;
  }
}
