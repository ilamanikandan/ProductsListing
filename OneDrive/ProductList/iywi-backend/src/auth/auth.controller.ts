import { Controller, Body } from '@nestjs/common';
import { Api } from '@decorator';
import { AuthService } from './auth.service';
import {
  RegisterDto,
  LoginDto,
  VerifyEmailDto,
  ForgetPasswordDto,
  SetPasswordDto,
  AuthResponseDto,
  RegisterResponseDto,
} from './auth.dto';
import { AppError } from '@types';
import {
  EmailAlreadyExistsError,
  UserNotFoundError,
} from 'src/user/user.error';
import {
  EmailNotVerifiedError,
  InvalidCredentialsError,
  InvalidTokenError,
  PasswordMismatchError,
  TokenExpiredError,
} from './auth.error';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Register
  @Api({
    isPublic: true,
    verb: 'POST',
    path: 'register',
    swaggerSuccessResponse: RegisterResponseDto,
    swaggerRequestErrors: [EmailAlreadyExistsError],
  })
  async register(@Body() dto: RegisterDto): Promise<RegisterResponseDto> {
    const result = await this.authService.register(dto);
    if (result instanceof AppError) throw result;
    if (!result.id) {
      throw new Error('User ID is undefined');
    }

    return new RegisterResponseDto(result.id, result.email);
  }

  // Login
  @Api({
    isPublic: true,
    verb: 'POST',
    path: 'login',
    swaggerSuccessResponse: AuthResponseDto,
    swaggerRequestErrors: [InvalidCredentialsError, EmailNotVerifiedError],
  })
  async login(@Body() dto: LoginDto): Promise<AuthResponseDto> {
    const result = await this.authService.login(dto);
    if (result instanceof AppError) throw result;
    if (!result.userId) {
      throw new Error('User ID is undefined');
    }

    return new AuthResponseDto(
      result.accessToken,
      result.refreshToken,
      result.userId,
      result.role,
    );
  }

  // Email
  @Api({
    isPublic: true,
    verb: 'POST',
    path: 'verify-email',
    swaggerSuccessResponse: null,
    swaggerRequestErrors: [InvalidTokenError, TokenExpiredError],
  })
  async verifyEmail(@Body() dto: VerifyEmailDto) {
    const result = await this.authService.verifyEmail(dto);
    if (result instanceof AppError) throw result;

    return result;
  }

  //  Forget password
  @Api({
    isPublic: true,
    verb: 'POST',
    path: 'forget-password',
    swaggerSuccessResponse: null,
    swaggerRequestErrors: [UserNotFoundError],
  })
  async forgetPassword(@Body() dto: ForgetPasswordDto) {
    const result = await this.authService.forgetPassword(dto);
    if (result instanceof AppError) throw result;

    return result;
  }

  //  Set password
  @Api({
    isPublic: true,
    verb: 'POST',
    path: 'set-password',
    swaggerSuccessResponse: null,
    swaggerRequestErrors: [
      PasswordMismatchError,
      InvalidTokenError,
      TokenExpiredError,
    ],
  })
  async setPassword(@Body() dto: SetPasswordDto) {
    const result = await this.authService.setPassword(dto);
    if (result instanceof AppError) throw result;

    return result;
  }
}
