import { NotFoundError } from '@/utils/errors';
import { ApplicationWithJob, BookmarkWithJob } from '@/types/profile.types';
import { UserRecord } from '@/types/users.types';
import { Pool } from 'pg';

class ProfileRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async getUserById(id: string): Promise<UserRecord> {
    const query = {
      text: `
				SELECT id, name, email, role, created_at, updated_at
				FROM users
				WHERE id = $1
			`,
      values: [id],
    };

    const result = await this._pool.query<UserRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as UserRecord;
  }

  async getBookmarksByUserId(userId: string): Promise<BookmarkWithJob[]> {
    const query = {
      text: `
				SELECT
					b.id,
					b.user_id,
					b.job_id,
					b.created_at,
					b.updated_at,
					j.title AS job_title,
					j.status AS job_status
				FROM bookmarks b
				JOIN jobs j ON j.id = b.job_id
				WHERE b.user_id = $1
				ORDER BY b.created_at DESC
			`,
      values: [userId],
    };

    const result = await this._pool.query<BookmarkWithJob>(query);

    // Two path either throw the error or return empty array if no bookmarks found for the user
    // Dicoding it seems take the empty array as return
    // if (!result.rows.length) {
    //   throw new NotFoundError('No bookmarks found for the user');
    // }

    return result.rows;
  }

  async getApplicationsByUserId(userId: string): Promise<ApplicationWithJob[]> {
    const query = {
      text: `
				SELECT
					a.id,
					a.user_id,
					a.job_id,
					a.status,
					j.title AS job_title,
          j.description AS job_description,
          j.job_type AS job_job_type,
          j.company_id AS job_company_id,
          j.experience_level AS job_experience_level,
          j.location_type AS job_location_type,
          j.location_city AS job_location_city,
          j.is_salary_visible AS job_is_salary_visible,
					j.status AS job_status,
          a.created_at,
					a.updated_at
				FROM applications a
				JOIN jobs j ON j.id = a.job_id
				WHERE a.user_id = $1
				ORDER BY a.created_at DESC
			`,
      values: [userId],
    };

    const result = await this._pool.query<ApplicationWithJob>(query);

    // Two path either throw the error or return empty array if no bookmarks found for the user
    // Dicoding it seems take the empty array as return
    // if (!result.rows.length) {
    //   throw new NotFoundError('No bookmarks found for the user');
    // }

    return result.rows;
  }
}

export default ProfileRepository;
