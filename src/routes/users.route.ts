import UsersController from '@/controller/users.controller';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  createUserSchema,
  updateUserSchema,
  userIdParamsSchema,
} from '@/validators/users.validate';
import { Router } from 'express';

const router = Router();
const usersController = new UsersController();

router.post(
  '/',
  validateMiddleware(createUserSchema),
  usersController.createUser,
);
router.get('/', usersController.getUsers);
router.get(
  '/:id',
  validateMiddleware(userIdParamsSchema, 'params'),
  usersController.getUserById,
);
router.put(
  '/:id',
  validateMiddleware(userIdParamsSchema, 'params'),
  validateMiddleware(updateUserSchema),
  usersController.updateUserById,
);
router.delete(
  '/:id',
  validateMiddleware(userIdParamsSchema, 'params'),
  usersController.deleteUserById,
);

export default router;
