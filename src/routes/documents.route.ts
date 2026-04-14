import DocumentsController from '@/controller/documents.controller';
import { validateMiddleware } from '@/middleware/validate.middleware';
import {
  createDocumentSchema,
  documentIdParamsSchema,
  updateDocumentSchema,
} from '@/validators/documents.validate';
import { Router } from 'express';

const router = Router();
const documentsController = new DocumentsController();

router.post(
  '/',
  validateMiddleware(createDocumentSchema),
  documentsController.createDocument,
);
router.get('/', documentsController.getDocuments);
router.get(
  '/:id',
  validateMiddleware(documentIdParamsSchema, 'params'),
  documentsController.getDocumentById,
);
router.put(
  '/:id',
  validateMiddleware(documentIdParamsSchema, 'params'),
  validateMiddleware(updateDocumentSchema),
  documentsController.updateDocumentById,
);
router.delete(
  '/:id',
  validateMiddleware(documentIdParamsSchema, 'params'),
  documentsController.deleteDocumentById,
);

export default router;
