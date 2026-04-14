import CompaniesController from '@/controller/companies.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  companyIdParamsSchema,
  createCompanySchema,
  updateCompanySchema,
} from '@/validators/companies.validate';
import { Router } from 'express';

const router = Router();
const companiesController = new CompaniesController();

router.post(
  '/',
  authMiddleware,
  validateMiddleware(createCompanySchema),
  companiesController.createCompany,
);
router.get('/', companiesController.getCompanies);
router.get(
  '/:id',
  validateMiddleware(companyIdParamsSchema, 'params'),
  companiesController.getCompanyById,
);
router.put(
  '/:id',
  authMiddleware,
  validateMiddleware(companyIdParamsSchema, 'params'),
  validateMiddleware(updateCompanySchema),
  companiesController.updateCompanyById,
);
router.delete(
  '/:id',
  authMiddleware,
  validateMiddleware(companyIdParamsSchema, 'params'),
  companiesController.deleteCompanyById,
);

export default router;
