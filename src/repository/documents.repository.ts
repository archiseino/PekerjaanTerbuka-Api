import { NotFoundError } from '@/utils/errors';
import { CreateDocumentInput, DocumentRecord } from '@/types/documents.types';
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
        INSERT INTO documents (id, user_id, name, url, type, filename, original_name, size, mime_type)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id, user_id, name, url, type, filename, original_name, size, mime_type, created_at, updated_at
      `,
      values: [
        id,
        payload.user_id,
        payload.name,
        payload.url,
        payload.type ?? 'resume',
        payload.filename ?? '',
        payload.original_name ?? '',
        payload.size ?? 0,
        payload.mime_type ?? '',
      ],
    };

    const result = await this._pool.query<DocumentRecord>(query);
    return result.rows[0] as DocumentRecord;
  }

  async getDocuments(): Promise<DocumentRecord[]> {
    const query = {
      text: `
        SELECT id, user_id, name, url, type, filename, original_name, size, mime_type, created_at, updated_at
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
        SELECT id, user_id, name, url, type, filename, original_name, size, mime_type, created_at, updated_at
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

  async deleteDocumentById(
    id: string,
  ): Promise<{ id: string; filename?: string }> {
    const query = {
      text: 'DELETE FROM documents WHERE id = $1 RETURNING id, filename',
      values: [id],
    };

    const result = await this._pool.query<{ id: string; filename?: string }>(
      query,
    );

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string; filename?: string };
  }
}

export default DocumentsRepository;
