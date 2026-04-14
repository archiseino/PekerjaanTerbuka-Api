import CompaniesRepository from '@/repository/companies.repository';
import {
  CompanyRecord,
  CreateCompanyInput,
  UpdateCompanyInput,
} from '@/types/companies.types';

class CompaniesService {
  private readonly _companiesRepository: CompaniesRepository;

  constructor(companiesRepository = new CompaniesRepository()) {
    this._companiesRepository = companiesRepository;
  }

  async createCompany(payload: CreateCompanyInput): Promise<CompanyRecord> {
    return this._companiesRepository.addCompany(payload);
  }

  async getCompanies(): Promise<CompanyRecord[]> {
    return this._companiesRepository.getCompanies();
  }

  async getCompanyById(id: string): Promise<CompanyRecord> {
    return this._companiesRepository.getCompanyById(id);
  }

  async updateCompanyById(
    id: string,
    payload: UpdateCompanyInput,
  ): Promise<CompanyRecord> {
    return this._companiesRepository.updateCompanyById(id, payload);
  }

  async deleteCompanyById(id: string): Promise<{ id: string }> {
    return this._companiesRepository.deleteCompanyById(id);
  }
}

export default CompaniesService;
