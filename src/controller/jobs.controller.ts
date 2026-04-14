import JobsService from '@/services/jobs.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class JobsController {
  private readonly _jobsService: JobsService;

  constructor(jobsService = new JobsService()) {
    this._jobsService = jobsService;
  }

  createJob = async (req: Request, res: Response) => {
    const job = await this._jobsService.createJob(req.body);
    return sendSuccess(res, job, 'Job created successfully', 201);
  };

  getJobs = async (req: Request, res: Response) => {
    const { title, 'company-name': companyName } = req.query as {
      title?: string;
      'company-name'?: string;
    };

    const filters = {
      ...(title ? { title } : {}),
      ...(companyName ? { company_name: companyName } : {}),
    };

    const jobs = await this._jobsService.getJobs(filters);

    return sendSuccess(res, { jobs: jobs }, 'Jobs fetched successfully');
  };

  getJobsByCompanyId = async (req: Request, res: Response) => {
    const jobs = await this._jobsService.getJobsByCompanyId(
      req.params['id'] as string,
    );
    return sendSuccess(res, { jobs }, 'Jobs fetched successfully');
  };

  getJobsByCategoryId = async (req: Request, res: Response) => {
    const jobs = await this._jobsService.getJobsByCategoryId(
      req.params['id'] as string,
    );
    return sendSuccess(res, { jobs }, 'Jobs fetched successfully');
  };

  getJobById = async (req: Request, res: Response) => {
    const job = await this._jobsService.getJobById(req.params['id'] as string);
    return sendSuccess(res, job, 'Job fetched successfully');
  };

  updateJobById = async (req: Request, res: Response) => {
    const job = await this._jobsService.updateJobById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, job, 'Job updated successfully');
  };

  deleteJobById = async (req: Request, res: Response) => {
    const deleted = await this._jobsService.deleteJobById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Job deleted successfully');
  };
}

export default JobsController;
