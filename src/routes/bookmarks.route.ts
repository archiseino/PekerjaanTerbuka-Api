import BookmarksController from '@/controller/bookmarks.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { Router } from 'express';

const router = Router();
const bookmarksController = new BookmarksController();

router.get('/', authMiddleware, bookmarksController.getBookmarks);

export default router;
