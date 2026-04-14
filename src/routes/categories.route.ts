import CategoriesController from '@/controller/categories.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  categoryIdParamsSchema,
  createCategorySchema,
  updateCategorySchema,
} from '@/validators/categories.validate';
import { Router } from 'express';

const router = Router();
const categoriesController = new CategoriesController();

router.post(
  '/',
  authMiddleware,
  validateMiddleware(createCategorySchema),
  categoriesController.createCategory,
);
router.get('/', categoriesController.getCategories);
router.get(
  '/:id',
  validateMiddleware(categoryIdParamsSchema, 'params'),
  categoriesController.getCategoryById,
);
router.put(
  '/:id',
  authMiddleware,
  validateMiddleware(categoryIdParamsSchema, 'params'),
  validateMiddleware(updateCategorySchema),
  categoriesController.updateCategoryById,
);
router.delete(
  '/:id',
  authMiddleware,
  validateMiddleware(categoryIdParamsSchema, 'params'),
  categoriesController.deleteCategoryById,
);

export default router;
