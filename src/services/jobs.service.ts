import JobsRepository from '@/repository/jobs.repository';
import {
  CreateJobInput,
  GetJobsFilters,
  JobRecord,
  UpdateJobInput,
} from '@/types/jobs.types';

class JobsService {
  private readonly _jobsRepository: JobsRepository;

  constructor(jobsRepository = new JobsRepository()) {
    this._jobsRepository = jobsRepository;
  }

  async createJob(payload: CreateJobInput): Promise<JobRecord> {
    return this._jobsRepository.addJob(payload);
  }

  async getJobs(filters: GetJobsFilters = {}): Promise<JobRecord[]> {
    return this._jobsRepository.getJobs(filters);
  }

  async getJobsByCompanyId(companyId: string): Promise<JobRecord[]> {
    return this._jobsRepository.getJobByCompanyOrCategoryId({
      column: 'company_id',
      value: companyId,
    });
  }

  async getJobsByCategoryId(categoryId: string): Promise<JobRecord[]> {
    return this._jobsRepository.getJobByCompanyOrCategoryId({
      column: 'category_id',
      value: categoryId,
    });
  }

  async getJobById(id: string): Promise<JobRecord> {
    return this._jobsRepository.getJobById(id);
  }

  async updateJobById(id: string, payload: UpdateJobInput): Promise<JobRecord> {
    return this._jobsRepository.updateJobById(id, payload);
  }

  async deleteJobById(id: string): Promise<{ id: string }> {
    return this._jobsRepository.deleteJobById(id);
  }
}

export default JobsService;
