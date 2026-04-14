import { NotFoundError } from '@/utils/errors';
import {
  CreateDocumentInput,
  DocumentRecord,
  UpdateDocumentInput,
} from '@/types/documents.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class DocumentsRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addDocument(payload: CreateDocumentInput): Promise<DocumentRecord> {
    const id = generateId();
    const query = {
      text: `
        INSERT INTO documents (id, user_id, name, url, type)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, user_id, name, url, type, created_at, updated_at
      `,
      values: [
        id,
        payload.user_id,
        payload.name,
        payload.url,
        payload.type ?? 'resume',
      ],
    };

    const result = await this._pool.query<DocumentRecord>(query);
    return result.rows[0] as DocumentRecord;
  }

  async getDocuments(): Promise<DocumentRecord[]> {
    const query = {
      text: `
        SELECT id, user_id, name, url, type, created_at, updated_at
        FROM documents
        ORDER BY created_at DESC
      `,
    };

    const result = await this._pool.query<DocumentRecord>(query);
    return result.rows;
  }

  async getDocumentById(id: string): Promise<DocumentRecord> {
    const query = {
      text: `
        SELECT id, user_id, name, url, type, created_at, updated_at
        FROM documents
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await this._pool.query<DocumentRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as DocumentRecord;
  }

  async updateDocumentById(
    id: string,
    payload: UpdateDocumentInput,
  ): Promise<DocumentRecord> {
    const query = {
      text: `
        UPDATE documents
        SET
          user_id = $1,
          name = $2,
          url = $3,
          type = $4,
          updated_at = now()
        WHERE id = $5
        RETURNING id, user_id, name, url, type, created_at, updated_at
      `,
      values: [
        payload.user_id,
        payload.name,
        payload.url,
        payload.type ?? 'resume',
        id,
      ],
    };

    const result = await this._pool.query<DocumentRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as DocumentRecord;
  }

  async deleteDocumentById(id: string): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM documents WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default DocumentsRepository;
