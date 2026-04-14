import { NotFoundError } from '@/utils/errors';
import { BookmarkRecord, CreateBookmarkInput } from '@/types/bookmarks.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class BookmarksRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addBookmark(payload: CreateBookmarkInput): Promise<BookmarkRecord> {
    const id = generateId();
    const query = {
      text: `
				INSERT INTO bookmarks (id, user_id, job_id)
				VALUES ($1, $2, $3)
				RETURNING id, user_id, job_id
			`,
      values: [id, payload.user_id, payload.job_id],
    };

    const result = await this._pool.query<BookmarkRecord>(query);
    return result.rows[0] as BookmarkRecord;
  }

  async getBookmarks(): Promise<BookmarkRecord[]> {
    const query = {
      text: `
				SELECT id, user_id, job_id
				FROM bookmarks
				ORDER BY created_at DESC
			`,
    };

    const result = await this._pool.query<BookmarkRecord>(query);
    return result.rows;
  }

  async getBookmarkByUserAndJob(
    userId: string,
    jobId: string,
    bookmarkId: string,
  ): Promise<BookmarkRecord> {
    const query = {
      text: `
				SELECT id, user_id, job_id
				FROM bookmarks
				WHERE user_id = $1 AND job_id = $2 AND id = $3
				LIMIT 1
			`,
      values: [userId, jobId, bookmarkId],
    };

    const result = await this._pool.query<BookmarkRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as BookmarkRecord;
  }

  async deleteBookmarkByUserAndJob(
    userId: string,
    jobId: string,
  ): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
      values: [userId, jobId],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default BookmarksRepository;
