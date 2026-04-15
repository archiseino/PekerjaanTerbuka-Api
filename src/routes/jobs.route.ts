import JobsController from '@/controller/jobs.controller';
import BookmarksController from '@/controller/bookmarks.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  bookmarkJobBookmarkParamsSchema,
  bookmarkJobParamsSchema,
} from '@/validators/bookmarks.validate';
import {
  createJobSchema,
  jobIdCategoryCompanySchema,
  jobIdParamsSchema,
  updateJobSchema,
} from '@/validators/jobs.validate';
import { Router } from 'express';

const router = Router();
const jobsController = new JobsController();
const bookmarksController = new BookmarksController();

router.post(
  '/',
  authMiddleware,
  validateMiddleware(createJobSchema),
  jobsController.createJob,
);
router.get('/', jobsController.getJobs);
router.get(
  '/:id',
  validateMiddleware(jobIdParamsSchema, 'params'),
  jobsController.getJobById,
);
router.get(
  '/company/:id',
  validateMiddleware(jobIdCategoryCompanySchema, 'params'),
  jobsController.getJobsByCompanyId,
);
router.get(
  '/category/:id',
  validateMiddleware(jobIdCategoryCompanySchema, 'params'),
  jobsController.getJobsByCategoryId,
);
router.put(
  '/:id',
  authMiddleware,
  validateMiddleware(jobIdParamsSchema, 'params'),
  validateMiddleware(updateJobSchema),
  jobsController.updateJobById,
);
router.delete(
  '/:id',
  authMiddleware,

  validateMiddleware(jobIdParamsSchema, 'params'),
  jobsController.deleteJobById,
);

// Bookmark routes
router.post(
  '/:id/bookmark',
  authMiddleware,
  validateMiddleware(bookmarkJobParamsSchema, 'params'),
  bookmarksController.createBookmarkByJobAndUserId,
);
router.get(
  '/:id/bookmark/:bookmarkId',
  authMiddleware,
  validateMiddleware(bookmarkJobBookmarkParamsSchema, 'params'),
  bookmarksController.getBookmarkByJobAndUserId,
);
router.delete(
  '/:id/bookmark',
  authMiddleware,
  validateMiddleware(bookmarkJobParamsSchema, 'params'),
  bookmarksController.deleteBookmarkByJobAndUserId,
);

export default router;
