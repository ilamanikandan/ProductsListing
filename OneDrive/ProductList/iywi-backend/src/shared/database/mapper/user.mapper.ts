import { UserPersistence } from '@persistence/user.persistence';
import { userRole, UserType } from 'src/user/user.type';

export class UserMapper {
  static toDomain(entity: UserPersistence): UserType {
    return new UserType({
      id: entity.id,
      firstname: entity.firstname ?? '',
      lastname: entity.lastname ?? '',
      email: entity.email,
      password: entity.password ?? '',
      role: entity.role ?? userRole.Users,
      isActive: entity.isActive,
      resetToken: entity.resetToken ?? undefined,
      resetTokenExpiry: entity.resetTokenExpiry ?? undefined,
      emailVerified: entity.emailVerified,
      verificationToken: entity.verificationToken ?? undefined,
      verificationTokenExpiry: entity.verificationTokenExpiry ?? undefined,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toPersistence(domain: UserType): UserPersistence {
    const entity = new UserPersistence();
    entity.firstname = domain.firstname;
    entity.lastname = domain.lastname;
    entity.email = domain.email;
    entity.password = domain.password;
    entity.role = domain.role;
    entity.isActive = domain.isActive;
    entity.resetToken = domain.resetToken ?? null;
    entity.resetTokenExpiry = domain.resetTokenExpiry ?? null;
    entity.emailVerified = domain.emailVerified;
    entity.verificationToken = domain.verificationToken ?? null;
    entity.verificationTokenExpiry = domain.verificationTokenExpiry ?? null;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    return entity;
  }

  static toDto(entity: UserPersistence): any {
    return {
      id: entity.id,
      firstname: entity.firstname,
      lastname: entity.lastname,
      email: entity.email,
      role: entity.role,
      isActive: entity.isActive,
      emailVerified: entity.emailVerified,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
