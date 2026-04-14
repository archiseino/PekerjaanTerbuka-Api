import ProfileController from '@/controller/profile.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { Router } from 'express';

const router = Router();
const profileController = new ProfileController();

router.get('/', authMiddleware, profileController.getProfile);
router.get(
  '/applications',
  authMiddleware,
  profileController.getProfileApplications,
);
router.get('/bookmarks', authMiddleware, profileController.getProfileBookmarks);

export default router;
