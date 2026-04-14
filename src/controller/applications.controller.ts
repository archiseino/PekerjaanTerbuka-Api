import ApplicationsService from '@/services/applications.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class ApplicationsController {
  private readonly _applicationsService: ApplicationsService;

  constructor(applicationsService = new ApplicationsService()) {
    this._applicationsService = applicationsService;
  }

  createApplication = async (req: Request, res: Response) => {
    const application = await this._applicationsService.createApplication(
      req.body,
    );
    return sendSuccess(
      res,
      application,
      'Application created successfully',
      201,
    );
  };

  getApplications = async (_req: Request, res: Response) => {
    const applications = await this._applicationsService.getApplications();
    return sendSuccess(
      res,
      { applications }, // Wrap to match with the dicoding requirement
      'Applications fetched successfully',
    );
  };

  getApplicationsByUserId = async (req: Request, res: Response) => {
    const applications =
      await this._applicationsService.getApplicationsByUserId(
        req.params['id'] as string,
      );
    return sendSuccess(
      res,
      { applications },
      'Applications fetched successfully',
    );
  };

  getApplicationsByJobId = async (req: Request, res: Response) => {
    const applications = await this._applicationsService.getApplicationsByJobId(
      req.params['id'] as string,
    );
    return sendSuccess(
      res,
      { applications },
      'Applications fetched successfully',
    );
  };

  getApplicationById = async (req: Request, res: Response) => {
    const application = await this._applicationsService.getApplicationById(
      req.params['id'] as string,
    );
    return sendSuccess(res, application, 'Application fetched successfully');
  };

  updateApplicationById = async (req: Request, res: Response) => {
    const application = await this._applicationsService.updateApplicationById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, application, 'Application updated successfully');
  };

  deleteApplicationById = async (req: Request, res: Response) => {
    const deleted = await this._applicationsService.deleteApplicationById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Application deleted successfully');
  };
}

export default ApplicationsController;
