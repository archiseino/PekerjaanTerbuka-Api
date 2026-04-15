import DocumentsRepository from '@/repository/documents.repository';
import { NotFoundError } from '@/utils/errors';
import { CreateDocumentInput, DocumentRecord } from '@/types/documents.types';
import { constants } from 'node:fs';
import { access, unlink } from 'node:fs/promises';
import path from 'node:path';
import logger from '@/utils/logger';

class DocumentsService {
  private readonly _documentsRepository: DocumentsRepository;

  constructor(documentsRepository = new DocumentsRepository()) {
    this._documentsRepository = documentsRepository;
  }

  async uploadDocument(payload: CreateDocumentInput): Promise<DocumentRecord> {
    // Persist DB record. If DB insert fails, remove uploaded file to avoid orphan files.
    const result = await this._documentsRepository
      .addDocument(payload)
      .catch(async (err) => {
        // Attempt best-effort cleanup of the uploaded file if filename provided
        try {
          if (payload.filename) {
            const filePath = path.resolve(
              process.cwd(),
              'uploads',
              payload.filename,
            );
            await unlink(filePath).catch(() => undefined);
          }
        } catch (error) {
          logger.error('Failed to clean up document file after DB insertion', {
            error,
            documentId: payload.user_id,
            filename: payload.filename,
          });
        }
        throw err;
      });

    return result;
  }

  async getDocuments(): Promise<DocumentRecord[]> {
    return this._documentsRepository.getDocuments();
  }

  async getDocumentById(id: string): Promise<DocumentRecord> {
    return this._documentsRepository.getDocumentById(id);
  }

  async deleteDocumentById(id: string): Promise<{ id: string }> {
    const result = await this._documentsRepository.deleteDocumentById(id);

    // attempt to remove file from disk (best-effort)
    try {
      if (result.filename) {
        const filePath = path.resolve(
          process.cwd(),
          'uploads',
          result.filename as string,
        );
        await unlink(filePath).catch(() => undefined);
      }
    } catch (error) {
      // ignore cleanup errors
      logger.error('Failed to clean up document file after DB deletion', {
        error,
        documentId: id,
        filename: result.filename,
      });
    }

    return { id: result.id };
  }

  async getUploadedDocumentPath(filename: string): Promise<string> {
    const safeFileName = path.basename(filename);
    const filePath = path.resolve(process.cwd(), 'uploads', safeFileName);

    try {
      await access(filePath, constants.F_OK);
    } catch {
      throw new NotFoundError('Document file not found');
    }

    return filePath;
  }
}

export default DocumentsService;
