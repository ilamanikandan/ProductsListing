import { Role } from './role/role.type.js';
import { UserType } from './user/user.type.js';

export enum IntergrationEvent {
  UserSignUp = 'user.signup',
  UserCreated = 'user.created',
  RoleCreated = 'role.created',
  UserPasswordUpdated = 'user.all.passwordupdated',
  ForgotPasswordRequest = 'user.all.forgotpasswordrequest',
  SetPasswordResent = 'user.all.setpasswordresent',
  UserSessionForcedEnd = 'user.session.forcedend',
  UserInvited = 'user.invited',
  UserSuperAdminCreated = 'user.superadmin.created',
  // added
  OrderCreated = 'order.created',
}

export class SystemAdminCreatedEvent {
  constructor(readonly user: UserType) {}
}

export enum DomainEvent {
  DeleteUserAuth = 'user.auth.delete',
  DeleteRole = 'role.delete',
}

// Every other user besides system admin will need to set password upon invited
export class UserCreatedEvent {
  constructor(readonly user: UserType, readonly passwordToken: string) {}
}

export class UserInvitedEvent {
  constructor(readonly user: UserType, readonly passwordToken: string) {}
}

export class UserSignUpEvent {
  constructor(readonly user: UserType) {}
}

export class RoleCreatedEvent {
  constructor(readonly role: Role) {}
}

export class UserPasswordUpdatedEvent {
  constructor(readonly user: UserType) {}
}

export class ForgotPasswordEvent {
  constructor(readonly user: UserType, readonly passwordToken: string | null) {}
}

export class SetPasswordResentEvent {
  constructor(
    readonly user: UserType,
    readonly passwordToken: string | null,
    readonly portalUrl: string,
  ) {}
}

export class UserSessionForcedEndEvent {
  constructor(readonly user: UserType) {}
}
// added
export class OrderCreatedEvent {
  constructor(
    public readonly order: any, // Use your OrderType
    public readonly user: UserType,
  ) {}
}
