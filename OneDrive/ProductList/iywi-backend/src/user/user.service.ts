import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/shared/database/repository/user.repository';
import { UserNotFoundError } from './user.error';
import { UserProfileResponseDto } from './user.dto';

@Injectable()
export class UserService {
  constructor(private readonly usersRepo: UserRepository) {}

  async getProfile(userId: string): Promise<UserProfileResponseDto> {
    const user = await this.usersRepo.findById(userId);
    if (!user) throw new UserNotFoundError();

    return new UserProfileResponseDto({
      id: user.id,
      firstname: user.firstname ?? '',
      lastname: user.lastname ?? '',
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  async getAllUsers(): Promise<any[]> {
    const users = await this.usersRepo.findAllUsers();
    return users.map((user) => ({
      id: user.id,
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
    }));
  }
}
