import { Auth, FindAuthSpecs } from '@auth/types';
import { FailedToSaveResourceError } from '@error';
import { Injectable } from '@nestjs/common';
import { AuthPersistence } from '@persistence/auth.persistence';
import { UserNotFoundError } from 'src/user/user.error';
import { In } from 'typeorm';
import { AuthMapper } from '../mapper/auth.mapper';
import { BaseRepository } from './base.repository';

@Injectable()
export class AuthRepository extends BaseRepository<AuthPersistence> {
  protected model = AuthPersistence;

  async findOne(specs: FindAuthSpecs) {
    const repo = this.getDBRepository();
    const persistence = await repo.findOne({
      relations: {
        user: true,
      },
      where: {
        user:
          specs.userId || specs.userEmail
            ? {
                id: specs.userId,
                email: specs.userEmail,
              }
            : undefined,
        password: specs.password,
        passwordToken: specs.passwordToken,
      },
    });
    if (!persistence) {
      return new UserNotFoundError();
    }
    return AuthMapper.toDomain(persistence);
  }

  async save(auth: Auth) {
    const persistence = AuthMapper.toPersistence(auth);
    const repo = this.getDBRepository();
    try {
      const savedAuth = await repo.save(persistence);
      return AuthMapper.toDomain(savedAuth);
    } catch (e) {
      return new FailedToSaveResourceError('External', e?.stack);
    }
  }

  async delete(specs: FindAuthSpecs) {
    const repo = this.getDBRepository();
    try {
      if (
        !specs.userId &&
        (!specs.userIdList ||
          !Array.isArray(specs.userIdList) ||
          specs.userIdList.length === 0)
      ) {
        return new FailedToSaveResourceError(
          'External',
          'User id value not exists',
        );
      }
      const deletedResult = await repo.delete({
        user: specs.userId
          ? { id: specs.userId }
          : specs.userIdList
          ? {
              id: In(specs.userIdList),
            }
          : undefined,
      });
      return deletedResult;
    } catch (e) {
      return new FailedToSaveResourceError('External', e?.stack);
    }
  }
}
