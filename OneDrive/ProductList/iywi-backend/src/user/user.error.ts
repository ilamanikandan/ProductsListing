import { AppError, AppErrorType } from '@types';

export class UserNotFoundError extends AppError {
  static _type = AppErrorType.UserNotFoundError;
  protected _message = 'User not found';
}

export class EmailAlreadyExistsError extends AppError {
  static _type = AppErrorType.UserExistsWithEmailError;
  protected _message = 'Email already exists';
}
