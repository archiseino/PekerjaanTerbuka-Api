import AuthenticationController from '@/controller/authentication.controller';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  loginSchema,
  refreshAuthenticationSchema,
} from '@/validators/authentication.validate';
import { Router } from 'express';

const router = Router();
const authenticationController = new AuthenticationController();

router.post(
  '/',
  validateMiddleware(loginSchema),
  authenticationController.login,
);
router.put(
  '/',
  validateMiddleware(refreshAuthenticationSchema),
  authenticationController.refreshAuthentication,
);

router.delete(
  '/',
  validateMiddleware(refreshAuthenticationSchema),
  authenticationController.revokeToken,
);

export default router;
