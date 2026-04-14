import DocumentsRepository from '@/repository/documents.repository';
import {
  CreateDocumentInput,
  DocumentRecord,
  UpdateDocumentInput,
} from '@/types/documents.types';

class DocumentsService {
  private readonly _documentsRepository: DocumentsRepository;

  constructor(documentsRepository = new DocumentsRepository()) {
    this._documentsRepository = documentsRepository;
  }

  async createDocument(payload: CreateDocumentInput): Promise<DocumentRecord> {
    return this._documentsRepository.addDocument(payload);
  }

  async getDocuments(): Promise<DocumentRecord[]> {
    return this._documentsRepository.getDocuments();
  }

  async getDocumentById(id: string): Promise<DocumentRecord> {
    return this._documentsRepository.getDocumentById(id);
  }

  async updateDocumentById(
    id: string,
    payload: UpdateDocumentInput,
  ): Promise<DocumentRecord> {
    return this._documentsRepository.updateDocumentById(id, payload);
  }

  async deleteDocumentById(id: string): Promise<{ id: string }> {
    return this._documentsRepository.deleteDocumentById(id);
  }
}

export default DocumentsService;
