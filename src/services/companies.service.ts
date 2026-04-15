import CompaniesRepository from '@/repository/companies.repository';
import {
  CompanyRecord,
  CreateCompanyInput,
  UpdateCompanyInput,
} from '@/types/companies.types';
import { ServiceResult } from '@/utils/wrapper';
import cacheService from '@/config/redis';
import { InvariantError } from '@/utils/errors';
class CompaniesService {
  private readonly _companiesRepository: CompaniesRepository;

  constructor(companiesRepository = new CompaniesRepository()) {
    this._companiesRepository = companiesRepository;
  }

  async createCompany(
    userId: string,
    payload: CreateCompanyInput,
  ): Promise<CompanyRecord> {
    return this._companiesRepository.addCompany(userId, payload);
  }

  async getCompanies(): Promise<CompanyRecord[]> {
    return this._companiesRepository.getCompanies();
  }

  async getCompanyById(id: string): Promise<ServiceResult<CompanyRecord>> {
    const cacheKey = `company:${id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        return {
          data: JSON.parse(cached) as CompanyRecord,
          meta: { fromCache: true },
        };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }
    const company = await this._companiesRepository.getCompanyById(id);

    try {
      await cacheService.set(cacheKey, JSON.stringify(company), 3600);
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return { data: company, meta: { fromCache: false } };
  }

  async updateCompanyById(
    id: string,
    payload: UpdateCompanyInput,
  ): Promise<CompanyRecord> {
    try {
      await cacheService.del(`company:${id}`);
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }
    return this._companiesRepository.updateCompanyById(id, payload);
  }

  async deleteCompanyById(id: string): Promise<{ id: string }> {
    try {
      await cacheService.del(`company:${id}`);
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }
    return this._companiesRepository.deleteCompanyById(id);
  }
}

export default CompaniesService;
