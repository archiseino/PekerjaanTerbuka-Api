import DocumentsController from '@/controller/documents.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import { uploadFileMiddleware } from '@/middleware/upload.middleware';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  documentIdParamsSchema,
  uploadDocumentSchema,
} from '@/validators/documents.validate';
import { Router } from 'express';

const router = Router();
const documentsController = new DocumentsController();

router.post(
  '/',
  authMiddleware,
  uploadFileMiddleware,
  validateMiddleware(uploadDocumentSchema, 'file'),
  documentsController.uploadDocument,
);
router.get('/', documentsController.getDocuments);
router.get(
  '/:id',
  validateMiddleware(documentIdParamsSchema, 'params'),
  documentsController.getDocumentById,
);
router.delete(
  '/:id',
  authMiddleware,
  validateMiddleware(documentIdParamsSchema, 'params'),
  documentsController.deleteDocumentById,
);

export default router;
