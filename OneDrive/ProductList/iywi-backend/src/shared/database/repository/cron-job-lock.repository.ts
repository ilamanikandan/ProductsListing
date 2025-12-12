import { CronJobLockSetupError, FailedToSaveResourceError } from '@error';
import { Injectable } from '@nestjs/common';
import { BaseRepository } from './base.repository';
import { CronJobLockPersistence } from '@persistence/cron-job-lock.persistence';
import { CronJobLock, FindCronJobLockSpecs } from 'src/shared/cron/cron.types';
import { CronJobLockMapper } from '../mapper/cron-job-lock.mapper';

@Injectable()
export class CronJobLockRepository extends BaseRepository<CronJobLockPersistence> {
  protected model = CronJobLockPersistence;

  async save(lock: CronJobLock) {
    const persistence = CronJobLockMapper.toPersistence(lock);
    const repo = this.getDBRepository();
    try {
      const res = await repo.save(persistence);
      return CronJobLockMapper.toDomain(res);
    } catch (e) {
      return new FailedToSaveResourceError('External', e?.stack);
    }
  }

  async findOne(specs: FindCronJobLockSpecs) {
    const repo = this.getDBRepository();
    const persistence = await repo.findOne({
      where: {
        key: specs.key,
      },
    });
    if (!persistence) {
      return new CronJobLockSetupError();
    }
    return CronJobLockMapper.toDomain(persistence);
  }
}
