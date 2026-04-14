import ApplicationsRepository from '@/repository/applications.repository';
import {
  ApplicationRecord,
  CreateApplicationInput,
  UpdateApplicationInput,
} from '@/types/applications.types';

class ApplicationsService {
  private readonly _applicationsRepository: ApplicationsRepository;

  constructor(applicationsRepository = new ApplicationsRepository()) {
    this._applicationsRepository = applicationsRepository;
  }

  async createApplication(
    payload: CreateApplicationInput,
  ): Promise<ApplicationRecord> {
    return this._applicationsRepository.addApplication(payload);
  }

  async getApplications(): Promise<ApplicationRecord[]> {
    return this._applicationsRepository.getApplications();
  }

  async getApplicationsByUserId(userId: string): Promise<ApplicationRecord[]> {
    return this._applicationsRepository.getApplicationsByUserId(userId);
  }

  async getApplicationsByJobId(jobId: string): Promise<ApplicationRecord[]> {
    return this._applicationsRepository.getApplicationsByJobId(jobId);
  }

  async getApplicationById(id: string): Promise<ApplicationRecord> {
    return this._applicationsRepository.getApplicationById(id);
  }

  async updateApplicationById(
    id: string,
    payload: UpdateApplicationInput,
  ): Promise<ApplicationRecord> {
    return this._applicationsRepository.updateApplicationById(id, payload);
  }

  async deleteApplicationById(id: string): Promise<{ id: string }> {
    return this._applicationsRepository.deleteApplicationById(id);
  }
}

export default ApplicationsService;
