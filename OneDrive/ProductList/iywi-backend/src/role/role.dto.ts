import { SAMPLE_ROLE, SAMPLE_UUID } from '@constant';
import { DtoProperty, ResponseProperty } from '@decorator';
import { SystemPermissions, UserPermission } from '@types';
import { Role } from './role.type';

export class CreateRoleDto {
  @DtoProperty({
    type: 'String',
    isNotEmpty: true,
    swaggerSampleValue: SAMPLE_ROLE,
  })
  role: string;

  @DtoProperty({
    type: 'OneOf',
    possibleValues: [...SystemPermissions],
    isArray: true,
  })
  permissions: Array<UserPermission>;
}

export class GetRoleListData {
  @ResponseProperty(SAMPLE_UUID)
  readonly id: string;

  @ResponseProperty(SAMPLE_ROLE)
  readonly role: string;

  // @ResponseProperty(UserStatus.Active, {
  //   enum: UserStatus,
  //   enumName: 'UserStatus',
  // })
  // readonly status: UserStatusType;

  constructor(role: Role) {
    this.id = role.id;
    this.role = role.role;
    // this.status = role.status;
  }
}

export class GetRoleListResponse {
  @ResponseProperty(
    [
      {
        id: SAMPLE_UUID,
        role: SAMPLE_ROLE,
      },
    ],
    { type: GetRoleListData, required: true, isArray: true },
  )
  readonly data: GetRoleListData[];

  @ResponseProperty(2)
  readonly total: number;

  constructor(data: Role[], total: number) {
    this.data = data.map((category) => new GetRoleListData(category));
    this.total = total;
  }
}

export class CreateRoleResponse {
  @ResponseProperty(SAMPLE_UUID) readonly roleId: string;
  constructor(roleId: string) {
    this.roleId = roleId;
  }
}
