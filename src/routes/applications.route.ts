import ApplicationsController from '@/controller/applications.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  applicationIdParamsSchema,
  createApplicationSchema,
  updateApplicationSchema,
  applicationUserJobSchema,
} from '@/validators/applications.validate';
import { Router } from 'express';

const router = Router();
const applicationsController = new ApplicationsController();

router.post(
  '/',
  authMiddleware,
  validateMiddleware(createApplicationSchema),
  applicationsController.createApplication,
);
router.get('/', authMiddleware, applicationsController.getApplications);
router.get(
  '/user/:id',
  authMiddleware,
  validateMiddleware(applicationUserJobSchema, 'params'),
  applicationsController.getApplicationsByUserId,
);
router.get(
  '/job/:id',
  authMiddleware,
  validateMiddleware(applicationUserJobSchema, 'params'),
  applicationsController.getApplicationsByJobId,
);
router.get(
  '/:id',
  authMiddleware,
  validateMiddleware(applicationIdParamsSchema, 'params'),
  applicationsController.getApplicationById,
);
router.put(
  '/:id',
  authMiddleware,
  validateMiddleware(applicationIdParamsSchema, 'params'),
  validateMiddleware(updateApplicationSchema),
  applicationsController.updateApplicationById,
);
router.delete(
  '/:id',
  authMiddleware,
  validateMiddleware(applicationIdParamsSchema, 'params'),
  applicationsController.deleteApplicationById,
);

export default router;
