import { ApiProperty } from '@nestjs/swagger';
import { Readable } from 'stream';

export type Pagination<T> = {
  data: T[];
  total: number;
};

export enum Status {
  Active = 'Active',
  Inactive = 'Inactive',
}

export type StatusType = `${Status}`;

export enum UserPermission {
  ManageReports = 'MR',
  ManageDashboards = 'MD',
  ManageStatistics = 'MS',
  ManageUser = 'MU',
  ManageUserRole = 'MUR',
}

export type UserPermissionType = `${UserPermission}`;

export const SystemPermissions = Object.freeze([
  UserPermission.ManageUser,
  UserPermission.ManageReports,
  UserPermission.ManageDashboards,
  UserPermission.ManageStatistics,
  UserPermission.ManageUserRole,
]);

export const AdminPermissions = Object.freeze([
  UserPermission.ManageUser,
  UserPermission.ManageReports,
  UserPermission.ManageStatistics,
  UserPermission.ManageStatistics,
]);

export const AllPermissions = Object.freeze([
  UserPermission.ManageUser,
  UserPermission.ManageReports,
  UserPermission.ManageDashboards,
  UserPermission.ManageStatistics,
  UserPermission.ManageUserRole,
]);

export interface FileUploadData {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  buffer: Buffer | Uint8Array | Blob | string | Readable;
  size: number;
}

export type Constructor<I> = new (...args: any[]) => I;

export abstract class AppError {
  static _type: AppErrorType;
  protected _message: string;

  @ApiProperty({
    type: 'string',
  })
  get message() {
    return this._message;
  }

  @ApiProperty({
    type: 'string',
    enum: AppErrorType,
    enumName: 'ErrorType',
  })
  get type() {
    return (this.constructor as any)._type;
  }

  constructor(
    readonly source: 'Application' | 'External' = 'Application',
    readonly stack?: any,
  ) {}
}

export enum AppErrorType {
  // added
  CartItemNotFoundError = 'CartItemNotFound',
  CartOperationFailedError = 'CartOperationFailed',
  InvalidCartQuantityError = 'InvalidCartQuantity',
  CartAccessDeniedError = 'CartAccessDenied',
  CartClearFailedError = 'CartClearFailed',

  // added
  OrderNotFoundError = 'OrderNotFound',
  OrderCreationFailedError = 'OrderCreationFailed',
  InvalidOrderDataError = 'InvalidOrderData',
  OrderAccessDeniedError = 'OrderAccessDenied',
  EmptyCartOrderError = 'EmptyCartOrder',
  OrderStatusUpdateFailedError = 'OrderStatusUpdateFailed',
  InvalidProductSelectionError = 'InvalidProductSelection',
  OrderIdUndefinedError = 'OrderIdUndefined',
  UserIdUndefinedError = 'UserIdUndefined',
  OrderNotFoundAfterCreationError = 'OrderNotFoundAfterCreation',

  UserNotFoundError = 'UserNotFound',
  AuthNotFoundError = 'AuthNotFound',
  RoleNotFoundError = 'RoleNotFound',
  FailedToGetResourceError = 'FailedToGetResource',
  FailedToSaveResourceError = 'FailedToSaveResource',
  AddressNotFoundError = 'AddressNotFound',
  SystemAdminUserExistsError = 'SystemAdminUserExists',
  LimitExceedBulkCustomersUpdate = 'LimitExceedBulkCustomersUpdate',
  UserDoesNotHavePrivilegesError = 'UserDoesNotHavePrivileges',
  BadRequestError = 'BadRequest',
  InvalidPasswordError = 'InvalidPassword',
  UserExistsWithEmailError = 'UserExistsWithEmail',
  PasswordTokenNotFoundError = 'PasswordTokenNotFound',
  PasswordTokenExpiredError = 'PasswordTokenExpired',
  WrongPasswordError = 'WrongPassword',
  SameAsOneOfPreviousPasswordsError = 'SameAsOneOfPreviousPasswords',
  PermissionsRequiredError = 'PermissionsRequired',
  InvalidPermissionNameError = 'InvalidPermissionName',
  InvalidPermissionForUserTypeError = 'InvalidPermissionForUserType',
  UserNotActiveError = 'UserNotActive',
  AuthNotActiveError = 'AuthNotActive',
  RoleNotActiveError = 'RoleNotActive',
  RefreshTokenExpiredOrNotActiveError = 'RefreshTokenExpiredOrNotActive',
  UserIsNotEligibleForInvitationError = 'UserIsNotEligibleForInvitation',
  CannotDeactivateInvitedUserError = 'CannotDeactivateInvitedUser',
  CannotDeactivateDeactivatedUserError = 'CannotDeactivateDeactivatedUser',
  CannotDeactivateInactiveUserError = 'CannotDeactivateInactiveUser',
  CannotDeactivateRequestedUserError = 'CannotDeactivateRequestedUser',
  ForbiddenError = 'Forbidden',
  UnauthorizedError = 'Unauthorized',
  RefreshTokenBlockedError = 'RefreshTokenBlocked',
  InvalidEmailValidationError = 'InvalidEmail',
  InvalidIntValidationError = 'InvalidInt',
  InvalidDecimalValidationError = 'InvalidDecimal',
  InvalidNumberValidationError = 'InvalidNumber',
  MinNumberValidationError = 'MinNumber',
  MaxNumberValidationError = 'MaxNumber',
  NotMatchingRegexValidationError = 'NotMatchingRegex',
  NotOneOfValuesValidationError = 'NotOneOfValues',
  InvalidDateValidationError = 'InvalidDate',
  InvalidStringValidationError = 'InvalidString',
  InvalidBoolValidationError = 'InvalidBool',
  InvalidValueValidationError = 'InvalidValue',
  MinStringLengthValidationError = 'MinStringLength',
  MaxStringLengthValidationError = 'MaxStringLength',
  MediaFileNotFoundError = 'MediaFileNotFound',
  MediaFileInvalidError = 'MediaFileInvalid',
  FileTypeNotSupportedError = 'FileTypeNotSupported',
  MediaFileTypeMetaDataNotFoundError = 'MediaFileTypeMetaDataNotFound',
  MediaFileFailedToProcessError = 'MediaFileFailedToProcess',
  InternalServerError = 'InternalServerError',
  AWSHeadObjectNotFoundError = 'AWSHeadObjectNotFoundError',
  InvalidEnumValidationError = 'InvalidEnumValidationError',
  AWSObjectNotFoundError = 'AWSObjectNotFoundError',
  ServiceError = 'ServiceError',
  InvalidDateRangeError = 'InvalidDateRangeError',
  CronJobLockSetUpError = 'CronJobLockSetUpError',
  InvalidPhoneNumberError = 'InvalidPhoneNumberError',
  UserNotSystemAdmin = 'UserNotSystemAdmin',
  CannotReactivateInvitedUserError = 'CannotReactivateInvitedUserError',
  CannotReactivateActiveUserError = 'CannotReactivateActiveUserError',
  CannotReactivateRequestedUserError = 'CannotReactivateRequestedUserError',
  ValidationError = 'ValidationError',
}

export const AppErrorTypeValues = Object.values(AppErrorType).filter((item) => {
  return isNaN(Number(item));
});

export enum RescaleMode {
  contain = 'contain',
  cover = 'cover',
}

export enum UserSearchStatus {
  All = 'All',
  Active = 'Active',
  Deactivated = 'Deactivated',
  Inactive = 'Inactive',
  Invited = 'Invited',
  Requested = 'Requested',
  Uploaded = 'Uploaded',
}

export type StatusSearchType = 'Active' | 'Inactive' | 'Draft' | 'Idle' | 'All';

export enum SortType {
  DESC = 'DESC',
  ASC = 'ASC',
}

export const MAX_LIMIT = 1000;
