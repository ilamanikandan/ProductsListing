import { FailedToGetResourceError, FailedToSaveResourceError } from '@error';
import { Injectable } from '@nestjs/common';
import { RolePersistence } from '@persistence/role.persistence';
import { FindRoleSpecs, Role } from '@role/types';
import { Pagination } from '@types';
import { RoleNotFoundError } from 'src/role/role.error';
import { In, IsNull, Not } from 'typeorm';
import { RoleMapper } from '../mapper/role.mapper';
import { BaseRepository } from './base.repository';

@Injectable()
export class RoleRepository extends BaseRepository<RolePersistence> {
  protected model = RolePersistence;

  async findOne(specs: FindRoleSpecs) {
    const repo = this.getDBRepository();
    let qb = repo.createQueryBuilder('Role');
    if (specs.shouldIncludeDeleted) {
      qb = repo.createQueryBuilder('Role').withDeleted();
    }
    if (specs.roleId) {
      qb.andWhere('Role.id = :roleId', { roleId: specs.roleId });
    }
    if (specs.role) {
      qb.andWhere('Role.role = :role', { role: specs.role.toLowerCase() });
    }
    const persistence = await qb.getOne();
    if (!persistence) {
      return new RoleNotFoundError();
    }
    return RoleMapper.toDomain(persistence);
  }

  async findMany(specs: FindRoleSpecs) {
    const repo = this.getDBRepository();
    try {
      const [rows, total] = await repo.findAndCount({
        where: {
          id: specs.roleIdList?.length ? In(specs.roleIdList) : undefined,
          status: specs.status || undefined,
          deletedAt: specs.shouldIncludeDeleted ? Not(IsNull()) : IsNull(),
        },
        order: {
          createdAt: 'ASC',
        },
      });
      return {
        data: rows.map(RoleMapper.toDomain),
        total,
      } as Pagination<Role>;
    } catch (e) {
      return new FailedToGetResourceError('External', e?.stack);
    }
  }

  async save(role: Role) {
    const persistence = RoleMapper.toPersistence(role);
    const repo = this.getDBRepository();
    try {
      const savedRole = await repo.save(persistence);
      return RoleMapper.toDomain(savedRole);
    } catch (e) {
      return new FailedToSaveResourceError('External', e?.stack);
    }
  }

  async delete(specs: FindRoleSpecs) {
    const repo = this.getDBRepository();
    try {
      if (
        !specs.roleId &&
        (!specs.roleIdList ||
          !Array.isArray(specs.roleIdList) ||
          specs.roleIdList.length === 0)
      ) {
        return new FailedToSaveResourceError(
          'External',
          'Role id value not exists',
        );
      }
      const deletedResult = await repo.delete({
        id: specs.roleId
          ? specs.roleId
          : specs.roleIdList
          ? In(specs.roleIdList)
          : undefined,
      });
      return deletedResult;
    } catch (e) {
      return new FailedToSaveResourceError('External', e?.stack);
    }
  }
}
