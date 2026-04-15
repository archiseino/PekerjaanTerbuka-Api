import CompaniesService from '@/services/companies.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class CompaniesController {
  private readonly _companiesService: CompaniesService;

  constructor(companiesService = new CompaniesService()) {
    this._companiesService = companiesService;
  }

  createCompany = async (req: Request, res: Response) => {
    const userId = res.locals['user'].id as string;
    if (typeof userId !== 'string' || userId.length === 0) {
      throw new Error('User id is missing from token payload');
    }
    const company = await this._companiesService.createCompany(
      userId,
      req.body,
    );
    return sendSuccess(res, company, 'Company created successfully', 201);
  };

  getCompanies = async (_req: Request, res: Response) => {
    const companies = await this._companiesService.getCompanies();
    return sendSuccess(
      res,
      { companies: companies }, // Wrapping for Submission Criteria
      'Companies fetched successfully',
    );
  };

  getCompanyById = async (req: Request, res: Response) => {
    const result = await this._companiesService.getCompanyById(
      req.params['id'] as string,
    );
    res.setHeader(
      'X-Data-Source',
      result.meta?.fromCache ? 'cache' : 'database',
    );
    return sendSuccess(res, result.data, 'Company fetched successfully');
  };

  updateCompanyById = async (req: Request, res: Response) => {
    const company = await this._companiesService.updateCompanyById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, company, 'Company updated successfully');
  };

  deleteCompanyById = async (req: Request, res: Response) => {
    const deleted = await this._companiesService.deleteCompanyById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Company deleted successfully');
  };
}

export default CompaniesController;
