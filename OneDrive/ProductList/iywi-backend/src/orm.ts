/* eslint-disable import/no-unresolved */
import { DataSource } from 'typeorm';
import { AuthPersistence } from './shared/database/persistence/auth.persistence';
import { CronJobLockPersistence } from './shared/database/persistence/cron-job-lock.persistence';
import { CronJobPersistence } from './shared/database/persistence/cron-job.persistence';
import { RolePersistence } from './shared/database/persistence/role.persistence';
import { UserPersistence } from './shared/database/persistence/user.persistence';
import { Config } from './utils/config';
import { ProductPersistence } from '@persistence/product.persistence';
import { CartPersistence } from '@persistence/cart.persistence';
import { OrderPersistence } from '@persistence/order.persistence';
import { OrderItemPersistence } from '@persistence/order-item.persistence';
export const AppDataSource = new DataSource({
  type: Config.Database.Type as any,
  host: Config.Database.Host,
  port: Config.Database.Port,
  username: Config.Database.Username,
  password: Config.Database.Password,
  database: Config.Database.Name,
  entities: [
    UserPersistence,
    ProductPersistence,
    CartPersistence,
    OrderPersistence,
    OrderItemPersistence,
    // CronJobPersistence,
    // CronJobLockPersistence,
    AuthPersistence,
    // RolePersistence,
  ],
  migrations: ['dist/**/*/migration/*.js'],
  migrationsRun: false,
  // logging: ['query', 'error'],
  // cache:
  //   !process.argv.includes('migration:generate') &&
  //   !process.argv.includes('migration:revert')
  //     ? {
  //         // TODO: Not working yet
  //         type: 'ioredis/cluster',
  //         options: {
  //           startupNodes: [
  //             {
  //               host: Config.Cache.RedisHost,
  //               port: Config.Cache.RedisPort,
  //             },
  //           ],
  //         },
  //       }
  //     : undefined,
});
