import DocumentsService from '@/services/documents.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class DocumentsController {
  private readonly _documentsService: DocumentsService;

  constructor(documentsService = new DocumentsService()) {
    this._documentsService = documentsService;
  }

  createDocument = async (req: Request, res: Response) => {
    const document = await this._documentsService.createDocument(req.body);
    return sendSuccess(res, document, 'Document created successfully', 201);
  };

  getDocuments = async (_req: Request, res: Response) => {
    const documents = await this._documentsService.getDocuments();
    return sendSuccess(res, documents, 'Documents fetched successfully');
  };

  getDocumentById = async (req: Request, res: Response) => {
    const document = await this._documentsService.getDocumentById(
      req.params['id'] as string,
    );
    return sendSuccess(res, document, 'Document fetched successfully');
  };

  updateDocumentById = async (req: Request, res: Response) => {
    const document = await this._documentsService.updateDocumentById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, document, 'Document updated successfully');
  };

  deleteDocumentById = async (req: Request, res: Response) => {
    const deleted = await this._documentsService.deleteDocumentById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Document deleted successfully');
  };
}

export default DocumentsController;
