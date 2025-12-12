import { ResponseProperty } from '@decorator';
import { SAMPLE_USER_ID, SAMPLE_EMAIL, SAMPLE_FIRST_NAME } from '@constant';
import { userRole } from './user.type';

export class UserProfileResponseDto {
  @ResponseProperty(SAMPLE_USER_ID)
  readonly id: string;

  @ResponseProperty(SAMPLE_FIRST_NAME)
  readonly firstname: string;

  @ResponseProperty(SAMPLE_FIRST_NAME)
  readonly lastname: string;

  @ResponseProperty(SAMPLE_EMAIL)
  readonly email: string;

  @ResponseProperty(userRole.Users)
  readonly role: userRole;

  @ResponseProperty(true)
  readonly isActive: boolean;

  @ResponseProperty(true)
  readonly emailVerified: boolean;

  @ResponseProperty(new Date())
  readonly createdAt: Date;

  @ResponseProperty(new Date())
  readonly updatedAt: Date;

  constructor(partial: Partial<UserProfileResponseDto>) {
    Object.assign(this, partial);
  }
}
