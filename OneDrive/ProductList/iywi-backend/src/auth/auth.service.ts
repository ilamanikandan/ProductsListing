import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from 'src/shared/database/repository/user.repository';
import { UserMapper } from 'src/shared/database/mapper/user.mapper';
import { CryptoUtil, JwtUtil } from './auth.util';
import { userRole, UserType } from 'src/user/user.type';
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
import {
  RegisterDto,
  LoginDto,
  VerifyEmailDto,
  ForgetPasswordDto,
  SetPasswordDto,
} from './auth.dto';
import { EmailService } from 'src/shared/email/email.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepo: UserRepository,
    private readonly mailerService: EmailService,
  ) {}

  async register(dto: RegisterDto): Promise<UserType> {
    const existing = await this.usersRepo.findByEmail(dto.email);
    if (existing) throw new EmailAlreadyExistsError();

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const userDomain = new UserType({
      firstname: dto.firstname,
      lastname: dto.lastname,
      email: dto.email,
      password: hashedPassword,
      role: userRole.Users,
      isActive: false,
      emailVerified: false,
      verificationToken: CryptoUtil.generateToken(),
      verificationTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
      resetToken: null,
      resetTokenExpiry: null,
    });

    const saved = await this.usersRepo.save(userDomain);

    await this.mailerService.sendVerificationEmail(
      saved.email,
      userDomain.verificationToken!,
    );

    return saved;
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepo.findByEmail(dto.email);
    if (!user || !user.password) throw new InvalidCredentialsError();

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new InvalidCredentialsError();

    if (!user.emailVerified) throw new EmailNotVerifiedError();

    const accessToken = JwtUtil.sign({
      userId: user.id,
      role: user.role,
      email: user.email,
    });
    const refreshToken = CryptoUtil.generateToken();

    return { accessToken, refreshToken, userId: user.id, role: user.role };
  }

  async verifyEmail(dto: VerifyEmailDto) {
    const user = await this.usersRepo.findByVerification(dto.token);
    if (!user) throw new InvalidTokenError();

    if (
      user.verificationTokenExpiry &&
      user.verificationTokenExpiry < new Date()
    ) {
      throw new TokenExpiredError();
    }

    if (!user.id) {
      throw new Error('User ID is missing');
    }

    await this.usersRepo.update(user.id, {
      emailVerified: true,
      isActive: true,
      verificationToken: null,
      verificationTokenExpiry: null,
    });

    return { message: 'Email verified successfully' };
  }

  async forgetPassword(dto: ForgetPasswordDto) {
    const user = await this.usersRepo.findByEmail(dto.email);
    if (!user) throw new UserNotFoundError();

    if (!user.id) {
      throw new Error('User ID is missing');
    }

    const resetToken = CryptoUtil.generateToken();
    const resetTokenExpiry = new Date(Date.now() + 1 * 60 * 60 * 1000);

    await this.usersRepo.update(user.id, {
      resetToken,
      resetTokenExpiry,
    });

    await this.mailerService.sendResetPasswordEmail(user.email, resetToken);

    return { message: 'Reset password email sent' };
  }

  async setPassword(dto: SetPasswordDto) {
    if (dto.password !== dto.confrimPassword) throw new PasswordMismatchError();

    const user = await this.usersRepo.findByResetToken(dto.token);
    if (!user) throw new InvalidTokenError();

    if (user.resetTokenExpiry && user.resetTokenExpiry < new Date())
      throw new TokenExpiredError();

    if (!user.id) {
      throw new Error('User ID is missing');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    await this.usersRepo.update(user.id, {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null,
    });

    return { message: 'Password updated successfully' };
  }
}
