import { AuthRepository } from './repository/auth.repository';
import { CronJobLockRepository } from './repository/cron-job-lock.repository';
import { CronJobRepository } from './repository/cron-job.repository';

import { RoleRepository } from './repository/role.repository';
import { UserRepository } from './repository/user.repository';

export const databaseRepositories = [
  AuthRepository,
  CronJobRepository,
  CronJobLockRepository,
  RoleRepository,
  UserRepository,
];

export * from './helper';
export {
  AuthRepository,
  CronJobLockRepository,
  CronJobRepository,
  RoleRepository,
  UserRepository,
};
