export enum userRole {
  Users = 'user',
  ADMIN = 'admin',
}

export class UserType {
  private _id?: string;
  private _firstname: string;
  private _lastname: string;
  private _email: string;
  private _password: string;
  private _role: userRole;
  private _isActive: boolean;
  private _resetToken?: string | null;
  private _resetTokenExpiry?: Date | null;
  private _emailVerified: boolean;
  private _verificationToken?: string | null;
  private _verificationTokenExpiry?: Date | null;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(params: {
    id?: string;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    role: userRole;
    isActive: boolean;
    resetToken?: string | null;
    resetTokenExpiry?: Date | null;
    emailVerified: boolean;
    verificationToken?: string | null;
    verificationTokenExpiry?: Date | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this._id = params.id;
    this._firstname = params.firstname;
    this._lastname = params.lastname;
    this._email = params.email;
    this._password = params.password;
    this._role = params.role;
    this._isActive = params.isActive;
    this._resetToken = params.resetToken ?? null;
    this._resetTokenExpiry = params.resetTokenExpiry ?? null;
    this._emailVerified = params.emailVerified;
    this._verificationToken = params.verificationToken ?? null;
    this._verificationTokenExpiry = params.verificationTokenExpiry ?? null;
    this._createdAt = params.createdAt;
    this._updatedAt = params.updatedAt;
  }

  get id(): string | undefined {
    return this._id;
  }
  set id(value: string | undefined) {
    this._id = value;
  }

  get firstname(): string {
    return this._firstname;
  }
  set firstname(data: string) {
    this._firstname = data;
  }

  get lastname(): string {
    return this._lastname;
  }
  set lastname(data: string) {
    this._lastname = data;
  }

  get email(): string {
    return this._email;
  }
  set email(data: string) {
    this._email = data;
  }

  get password(): string {
    return this._password;
  }
  set password(data: string) {
    this._password = data;
  }

  get role(): userRole {
    return this._role;
  }
  set role(data: userRole) {
    this._role = data;
  }

  get isActive(): boolean {
    return this._isActive;
  }
  set isActive(data: boolean) {
    this._isActive = data;
  }

  get resetToken(): string | null | undefined {
    return this._resetToken;
  }
  set resetToken(data: string | null | undefined) {
    this._resetToken = data;
  }

  get resetTokenExpiry(): Date | null | undefined {
    return this._resetTokenExpiry;
  }
  set resetTokenExpiry(data: Date | null | undefined) {
    this._resetTokenExpiry = data;
  }

  get emailVerified(): boolean {
    return this._emailVerified;
  }
  set emailVerified(data: boolean) {
    this._emailVerified = data;
  }

  get verificationToken(): string | null | undefined {
    return this._verificationToken;
  }
  set verificationToken(data: string | null | undefined) {
    this._verificationToken = data;
  }

  get verificationTokenExpiry(): Date | null | undefined {
    return this._verificationTokenExpiry;
  }
  set verificationTokenExpiry(data: Date | null | undefined) {
    this._verificationTokenExpiry = data;
  }

  get createdAt(): Date {
    return this._createdAt;
  }
  set createdAt(data: Date) {
    this._createdAt = data;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }
  set updatedAt(data: Date) {
    this._updatedAt = data;
  }
}
