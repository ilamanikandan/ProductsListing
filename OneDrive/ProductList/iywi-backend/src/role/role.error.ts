import { AppError, AppErrorType } from '@types';

export class RoleNotFoundError extends AppError {
  static _type = AppErrorType.RoleNotFoundError;
  protected _message = 'Role is not found';
}

export class RoleNotActiveError extends AppError {
  static _type = AppErrorType.RoleNotActiveError;
  protected _message = 'Role is not active';
}
