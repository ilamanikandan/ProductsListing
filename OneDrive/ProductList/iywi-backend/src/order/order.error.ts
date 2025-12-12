import { AppError, AppErrorType } from '@types';

export class OrderNotFoundError extends AppError {
  static _type = AppErrorType.UserNotFoundError;
  protected _message = 'Order not found';
}

export class OrderCreationFailedError extends AppError {
  static _type = AppErrorType.CartOperationFailedError;
  protected _message = 'Order creation failed';
}

export class InvalidOrderDataError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'Invalid order data';
}

export class OrderAccessDeniedError extends AppError {
  static _type = AppErrorType.CartAccessDeniedError;
  protected _message = 'Access to order denied';
}

export class EmptyCartOrderError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'Cannot create order with empty cart items';
}

export class OrderStatusUpdateFailedError extends AppError {
  static _type = AppErrorType.CartOperationFailedError;
  protected _message = 'Order status update failed';
}

export class InvalidProductSelectionError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'No valid products selected for order';
}

export class OrderIdUndefinedError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'Order ID is undefined';
}

export class UserIdUndefinedError extends AppError {
  static _type = AppErrorType.ValidationError;
  protected _message = 'User ID is undefined';
}

export class OrderNotFoundAfterCreationError extends AppError {
  static _type = AppErrorType.CartOperationFailedError;
  protected _message = 'Order not found after creation';
}
