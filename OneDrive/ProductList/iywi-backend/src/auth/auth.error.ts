import { AppError, AppErrorType } from '@types';

export class InvalidCredentialsError extends AppError {
  static _type = AppErrorType.InvalidPasswordError;
  protected _message = 'Invalid credentials';
}

export class EmailNotVerifiedError extends AppError {
  static _type = AppErrorType.AuthNotActiveError;
  protected _message = 'Email not verified';
}

export class InvalidTokenError extends AppError {
  static _type = AppErrorType.PasswordTokenNotFoundError;
  protected _message = 'Invalid token';
}

export class TokenExpiredError extends AppError {
  static _type = AppErrorType.PasswordTokenExpiredError;
  protected _message = 'Token expired';
}

export class PasswordMismatchError extends AppError {
  static _type = AppErrorType.SameAsOneOfPreviousPasswordsError;
  protected _message = 'Passwords do not match';
}

export class AuthNotFoundError extends AppError {
  static _type = AppErrorType.AuthNotFoundError;
  protected _message = 'User is not found';
}

export class RefreshTokenExpiredOrNotActiveError extends AppError {
  static _type = AppErrorType.RefreshTokenExpiredOrNotActiveError;
  protected _message = 'Refresh token has expired or not active yet';

  constructor(stack?: any) {
    super(stack);
  }
}

export class PasswordTokenNotFoundError extends AppError {
  static _type = AppErrorType.PasswordTokenNotFoundError;
  protected _message = 'Set password link is invalid. Please check again.';
}

export class PasswordTokenExpiredError extends AppError {
  static _type = AppErrorType.PasswordTokenExpiredError;
  protected _message =
    'Set password link has expired. Please check your email for new link.';
}

export class InvalidPasswordError extends AppError {
  static _type = AppErrorType.InvalidPasswordError;
  protected _message = 'Password is invalid';
}

export class RefreshTokenBlockedError extends AppError {
  static _type = AppErrorType.RefreshTokenBlockedError;
  protected _message = 'You are not allowed to access this resource.';
}

export class WrongPasswordError extends AppError {
  static _type = AppErrorType.WrongPasswordError;
  protected _message = 'Password is incorrect';
}

export class AuthNotActiveError extends AppError {
  static _type = AppErrorType.UserNotActiveError;
  protected _message = 'User is not active';
}

export class SameAsOneOfPreviousPasswordsError extends AppError {
  static _type = AppErrorType.SameAsOneOfPreviousPasswordsError;
  protected _message =
    'New password cannot be the same as one of 5 previous passwords';
}
