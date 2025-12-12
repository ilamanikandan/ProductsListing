import { InvalidPermissionNameError, PermissionsRequiredError } from '@error';
import {
  AdminPermissions,
  MAX_LIMIT,
  Status,
  StatusType,
  UserPermission,
} from '@types';
import { randomUUID } from 'crypto';

export enum UserRole {
  SystemAdmin = 'systemadmin',
  Admin = 'admin',
  Owner = 'owner',
}
export type UserRoleType = `${UserRole}`;

export class FindRoleSpecs {
  private _roleId?: string;

  get roleId() {
    return this._roleId;
  }

  setRoleId(value: string) {
    this._roleId = value;
    return this;
  }

  private _shouldIncludeDeleted = false;

  get shouldIncludeDeleted() {
    return this._shouldIncludeDeleted;
  }

  includeDeleted = () => {
    this._shouldIncludeDeleted = true;
    return this;
  };

  private _roleIdList?: string[];

  get roleIdList() {
    return this._roleIdList;
  }

  setRoleIdList(value: string[]) {
    this._roleIdList = value;
    return this;
  }

  private _role?: string;

  get role() {
    return this._role;
  }

  setRole(value: string) {
    this._role = value;
    return this;
  }

  private _status?: StatusType;

  get status() {
    return this._status;
  }

  setStatus(value: StatusType) {
    this._status = value;
    return this;
  }

  private _limit = 20;

  get limit() {
    return this._limit;
  }

  setLimit(value?: number) {
    this._limit = value || MAX_LIMIT;
    return this;
  }

  // private _permissionList?: string;

  // get permissionList() {
  //   return this._permissionList;
  // }

  // setPermissionList(value: string) {
  //   this._permissionList = value;
  //   return this;
  // }
}

export class Role {
  constructor(
    private _id: string,
    private _role: string,
    private _permissionList: Set<UserPermission>,
    private _status: string,
    private _updatedAt: Date,
    private _createdAt: Date,
    private _deletedAt: Date | null,
  ) {}

  static create(params: {
    id: string;
    role: string;
    permissionList: Set<UserPermission>;
    status: string;
    updatedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
  }) {
    const {
      id,
      role,
      permissionList,
      status,
      updatedAt,
      createdAt,
      deletedAt,
    } = params;
    return new Role(
      id,
      role,
      permissionList,
      status,
      updatedAt,
      createdAt,
      deletedAt,
    );
  }

  public static validatePermissions(
    permissions: UserPermission[],
    possiblePermissions: UserPermission[],
  ) {
    if (!Array.isArray(permissions) || permissions.length === 0) {
      return new PermissionsRequiredError();
    }
    const invalidPermissions = permissions.filter(
      (permission) => possiblePermissions.indexOf(permission) === -1,
    );
    if (invalidPermissions.length > 0) {
      return new InvalidPermissionNameError();
    }
    return true;
  }

  public static populatePermissions(
    permissions: UserPermission[],
  ): Set<UserPermission> {
    const result: UserPermission[] = [...permissions];
    return new Set(result);
  }

  static async createNewRole(params: {
    role: string;
    permissions: Array<UserPermission>;
  }): Promise<Role> {
    const { role, permissions } = params;
    Role.validatePermissions(permissions, [...AdminPermissions]);
    const permissionList = Role.populatePermissions(permissions);
    const time = new Date();
    return Role.create({
      id: randomUUID(),
      role,
      permissionList,
      status: Status.Active,
      createdAt: time,
      updatedAt: time,
      deletedAt: null,
    });
  }

  get id() {
    return this._id;
  }

  get role() {
    return this._role;
  }

  get permissionList() {
    return this._permissionList;
  }

  get status() {
    return this._status;
  }

  get updatedAt() {
    return this._updatedAt;
  }

  get createdAt() {
    return this._createdAt;
  }

  get deletedAt() {
    return this._deletedAt;
  }

  setDeletedAt = (value: Date | null) => {
    this._deletedAt = value;
    return this;
  };
}
