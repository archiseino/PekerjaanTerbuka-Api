import ApplicationsRepository from '@/repository/applications.repository';
import cacheService from '@/config/redis';
import {
  ApplicationRecord,
  CreateApplicationInput,
  UpdateApplicationInput,
} from '@/types/applications.types';
import queueService from '@/config/queue';
import { ServiceResult } from '@/utils/wrapper';
import { InvariantError } from '@/utils/errors';

class ApplicationsService {
  private readonly _applicationsRepository: ApplicationsRepository;

  constructor(applicationsRepository = new ApplicationsRepository()) {
    this._applicationsRepository = applicationsRepository;
  }

  async createApplication(
    payload: CreateApplicationInput,
  ): Promise<ApplicationRecord> {
    const application =
      await this._applicationsRepository.addApplication(payload);

    // Invalidate related list caches
    try {
      if (payload.user_id) {
        await cacheService.del(`applications:user:${payload.user_id}`);
      }
      if (payload.job_id) {
        await cacheService.del(`applications:job:${payload.job_id}`);
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }

    // Send the queue with payload of application ID
    queueService.sendToQueue('applications:send_email', application.id);

    return application;
  }

  async getApplications(): Promise<ApplicationRecord[]> {
    return this._applicationsRepository.getApplications();
  }

  async getApplicationsByUserId(
    userId: string,
  ): Promise<ServiceResult<ApplicationRecord[]>> {
    const cacheKey = `applications:user:${userId}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as ApplicationRecord[];
        return { data: parsed, meta: { fromCache: true } };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }

    const applications =
      await this._applicationsRepository.getApplicationsByUserId(userId);
    try {
      await cacheService.set(cacheKey, JSON.stringify(applications), 3600);
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return { data: applications, meta: { fromCache: false } };
  }

  async getApplicationsByJobId(
    jobId: string,
  ): Promise<ServiceResult<ApplicationRecord[]>> {
    const cacheKey = `applications:job:${jobId}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as ApplicationRecord[];
        return { data: parsed, meta: { fromCache: true } };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }

    const applications =
      await this._applicationsRepository.getApplicationsByJobId(jobId);
    try {
      await cacheService.set(cacheKey, JSON.stringify(applications), 3600);
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return { data: applications, meta: { fromCache: false } };
  }

  async getApplicationById(
    id: string,
  ): Promise<ServiceResult<ApplicationRecord>> {
    const cacheKey = `applications:id:${id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as ApplicationRecord;
        return {
          data: parsed,
          meta: {
            fromCache: true,
          },
        };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }

    // Fallback to database if cache miss or error
    const application =
      await this._applicationsRepository.getApplicationById(id);
    try {
      if (application) {
        await cacheService.set(cacheKey, JSON.stringify(application), 3600);
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return {
      data: application,
      meta: {
        fromCache: false,
      },
    };
  }

  async updateApplicationById(
    id: string,
    payload: UpdateApplicationInput,
  ): Promise<ApplicationRecord> {
    const application =
      await this._applicationsRepository.updateApplicationById(id, payload);

    // Invalidate caches related to this application
    await cacheService.del(`applications:id:${id}`);

    try {
      await cacheService.del(`applications:id:${id}`);
      if (application?.user_id) {
        await cacheService.del(`applications:user:${application.user_id}`);
      }
      if (application?.job_id) {
        await cacheService.del(`applications:job:${application.job_id}`);
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }
    return application;
  }

  async deleteApplicationById(id: string): Promise<{ id: string }> {
    // Fetch the application to obtain user/job for targeted invalidation
    const deleted =
      await this._applicationsRepository.deleteApplicationById(id);
    try {
      await cacheService.del(`applications:id:${id}`);
      if (deleted.user_id) {
        await cacheService.del(`applications:user:${deleted.user_id}`);
      }
      if (deleted.job_id) {
        await cacheService.del(`applications:job:${deleted.job_id}`);
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }

    return deleted;
  }
}

export default ApplicationsService;
