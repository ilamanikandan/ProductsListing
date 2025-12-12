import {
  REGEX,
  SAMPLE_EMAIL,
  SAMPLE_FIRST_NAME,
  SAMPLE_JWT,
  SAMPLE_ROLE,
  SAMPLE_USER_ID,
} from '@constant';
import { DtoProperty, ResponseProperty } from '@decorator';
import { userRole } from 'src/user/user.type';

export class RegisterDto {
  @DtoProperty({ type: 'String', isNotEmpty: true })
  firstname: string;

  @DtoProperty({ type: 'String', isNotEmpty: true })
  lastname: string;

  @DtoProperty({ type: 'Email' })
  email: string;

  @DtoProperty({ type: 'Regex', matches: REGEX.PASSWORD })
  password: string;
}

export class LoginDto {
  @DtoProperty({ type: 'Email' })
  email: string;

  @DtoProperty({ type: 'Regex', matches: REGEX.PASSWORD })
  password: string;
}

export class SetPasswordDto {
  @DtoProperty({ type: 'Regex', matches: REGEX.PASSWORD })
  password: string;

  @DtoProperty({ type: 'Regex', matches: REGEX.PASSWORD })
  confrimPassword: string;

  @DtoProperty({ type: 'String' })
  token: string;
}

export class ForgetPasswordDto {
  @DtoProperty({ type: 'Email' })
  email: string;
}

export class VerifyEmailDto {
  @DtoProperty({ type: 'String' })
  token: string;
}

export class AuthResponseDto {
  @ResponseProperty(SAMPLE_JWT)
  readonly accessToken: string;

  @ResponseProperty(SAMPLE_JWT)
  readonly refreshToken: string;

  @ResponseProperty(SAMPLE_USER_ID)
  readonly userId: string;

  @ResponseProperty(SAMPLE_ROLE)
  readonly role: userRole;

  constructor(
    accessToken: string,
    refreshToken: string,
    userId: string,
    role: userRole,
  ) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.userId = userId;
    this.role = role;
  }
}

export class RegisterResponseDto {
  @ResponseProperty(SAMPLE_USER_ID)
  private userId: string;

  @ResponseProperty(SAMPLE_EMAIL)
  private email: string;

  constructor(userId: string, email: string) {
    this.userId = userId;
    this.email = email;
  }
}
