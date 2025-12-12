import { LogService } from '@logger';
import { Injectable } from '@nestjs/common';
import { AppError } from '@types';
import ip from 'ip';
import { TransactionHelper } from '../database';
import { CronJobLockRepository } from '../database/repository/cron-job-lock.repository';
import { CronJobRepository } from '../database/repository/cron-job.repository';
import { EventService } from '../event/event.service';
import {
  CronJob,
  CronJobKey,
  CronJobLock,
  FindCronJobLockSpecs,
} from './cron.types';

@Injectable()
export class CronService {
  private readonly _logger = new LogService(CronService.name);

  constructor(
    private _eventService: EventService,
    private _repo: CronJobLockRepository,
    private _cronJobRepo: CronJobRepository,
    private _transactionHelper: TransactionHelper,
  ) {}

  async createCronJobLocks() {
    try {
      await Promise.all(
        Object.values(CronJobKey).map((key) => {
          const cronJobLock = CronJobLock.create({
            key,
            locked: false,
          });

          return this._repo.save(cronJobLock);
        }),
      );
    } catch (e) {
      this._logger.error('cron job error', e);
    }
  }

  private _lockJobIfAvailable = async (key: CronJobKey) => {
    return await this._transactionHelper.start(async () => {
      const specs = new FindCronJobLockSpecs(key);
      const result = await this._repo.findOne(specs);
      if (result instanceof AppError) {
        return false;
      }
      if (!result.locked) {
        result.setLocked(true);
      } else {
        return false;
      }
      const res = await this._repo.save(result);
      if (res instanceof AppError) {
        return false;
      }
      return res.locked;
    }, 'SERIALIZABLE');
  };

  private _releaseLock = async (key: CronJobKey) => {
    return await this._transactionHelper.start(async () => {
      const specs = new FindCronJobLockSpecs(key);
      const result = await this._repo.findOne(specs);
      if (result instanceof AppError) {
        return false;
      }
      result.setLocked(false);
      const res = await this._repo.save(result);
      if (res instanceof AppError) {
        return false;
      }
      return true;
    }, 'SERIALIZABLE');
  };

  private _guardJob = async (key: CronJobKey, cb: () => void) => {
    const shouldContinue = await this._lockJobIfAvailable(key);

    if (!shouldContinue) {
      return;
    }
    const started = new Date();
    this._logger.log(`${key} job started at` + started);
    cb();
    const completed = new Date();
    this._logger.log('Sync Salesforce Programs job executed at' + completed);

    await this._releaseLock(key);
    const jobHistory = CronJob.create({
      key,
      executor: ip.address(),
      startedAt: started,
      completedAt: completed,
    });
    await this._cronJobRepo.save(jobHistory);
  };
}
