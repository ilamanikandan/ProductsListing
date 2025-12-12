import { AppError, AppErrorType } from '@types';

export class CartItemNotFoundError extends AppError {
  static _type = AppErrorType.UserNotFoundError;
  protected _message = 'Cart item not found';
}

export class CartOperationFailedError extends AppError {
  static _type = AppErrorType.CartOperationFailedError;
  protected _message = 'Cart operation failed';
}

export class InvalidCartQuantityError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'Quantity must be at least 1';
}

export class CartAccessDeniedError extends AppError {
  static _type = AppErrorType.CartAccessDeniedError;
  protected _message = 'Access to cart denied';
}

export class CartClearFailedError extends AppError {
  static _type = AppErrorType.CartOperationFailedError;
  protected _message = 'Failed to clear cart';
}
