import { AppError, AppErrorType } from '@types';

export class ProductNotFoundError extends AppError {
  static _type = AppErrorType.UserNotFoundError;
  protected _message = 'Product not found';
}
