import DocumentsService from '@/services/documents.service';
import { InvariantError } from '@/utils/errors';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';
import { UnauthorizedError } from '@/utils/errors';
import logger from '@/utils/logger';

class DocumentsController {
  private readonly _documentsService: DocumentsService;

  constructor(documentsService = new DocumentsService()) {
    this._documentsService = documentsService;
  }

  uploadDocument = async (req: Request, res: Response) => {
    if (!req.file) {
      throw new InvariantError('File is required');
    }

    logger.info('Received document upload request', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      filename: req.file.filename,
    });

    const userId = res.locals['user'].id as string;
    if (typeof userId !== 'string' || userId.length === 0) {
      throw new UnauthorizedError('User id is missing from token payload');
    }

    const absoluteUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const payload = {
      user_id: userId,
      name: req.file.originalname, // original filename as display name
      url: absoluteUrl, // path to the stored file
      type: 'resume' as const,
      filename: req.file.filename,
      original_name: req.file.originalname,
      size: req.file.size,
      mime_type: req.file.mimetype,
    };

    const document = await this._documentsService.uploadDocument(payload);

    const responsePayload = {
      documentId: document.id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      name: document.name,
      url: document.url,
      type: document.type,
      createdAt: document.created_at,
      updatedAt: document.updated_at,
    };

    return sendSuccess(
      res,
      responsePayload,
      'Document uploaded successfully',
      201,
    );
  };

  getDocuments = async (_req: Request, res: Response) => {
    const documents = await this._documentsService.getDocuments();
    return sendSuccess(res, { documents }, 'Documents fetched successfully');
  };

  getDocumentById = async (req: Request, res: Response) => {
    const document = await this._documentsService.getDocumentById(
      req.params['id'] as string,
    );

    // Serve the stored PDF file directly with proper headers
    const filePath = await this._documentsService.getUploadedDocumentPath(
      document.filename,
    );

    return res.sendFile(filePath, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${
          document.original_name || document.name
        }"`,
      },
    });
  };

  deleteDocumentById = async (req: Request, res: Response) => {
    const deleted = await this._documentsService.deleteDocumentById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Document deleted successfully');
  };

  getUploadedDocument = async (req: Request, res: Response) => {
    const filePath = await this._documentsService.getUploadedDocumentPath(
      req.params['filename'] as string,
    );

    return res.sendFile(filePath, {
      headers: {
        'Content-Type': 'application/pdf',
      },
    });
  };
}

export default DocumentsController;
