import { Pool } from 'pg';

import { NotFoundError } from '@/utils/errors';
import {
  ApplicationRecord,
  CreateApplicationInput,
  UpdateApplicationInput,
} from '@/types/applications.types';
import { generateId } from '@/utils/id';

class ApplicationsRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addApplication(
    payload: CreateApplicationInput,
  ): Promise<ApplicationRecord> {
    const id = generateId();
    const query = {
      text: `
                INSERT INTO applications (id, user_id, job_id, status)
                VALUES ($1, $2, $3, $4)
                RETURNING id, user_id, job_id, status
            `,
      values: [
        id,
        payload.user_id,
        payload.job_id,
        payload.status ?? 'pending',
      ],
    };

    const result = await this._pool.query<ApplicationRecord>(query);
    return result.rows[0] as ApplicationRecord;
  }

  async getApplications(): Promise<ApplicationRecord[]> {
    const query = {
      text: `
                SELECT a.id, a.user_id, a.job_id, a.status, j.title, j.description, j.job_type, j.experience_level, j.location_type, j.location_city, j.is_salary_visible, a.created_at, a.updated_at
                FROM applications a
                JOIN jobs j ON a.job_id = j.id
                ORDER BY a.created_at DESC
            `,
    };

    const result = await this._pool.query<ApplicationRecord>(query);
    return result.rows;
  }

  async getApplicationsByUserId(userId: string): Promise<ApplicationRecord[]> {
    const query = {
      text: `
                SELECT id, user_id, job_id, status
                FROM applications
                WHERE user_id = $1
                ORDER BY created_at DESC
            `,
      values: [userId],
    };

    const result = await this._pool.query<ApplicationRecord>(query);

    // It seems dicoding take the empty value by returning the empty array
    // if (!result.rows.length) {
    //   throw new NotFoundError('No applications found for the user');
    // }
    return result.rows;
  }

  async getApplicationsByJobId(jobId: string): Promise<ApplicationRecord[]> {
    const query = {
      text: `
                SELECT id, user_id, job_id, status
                FROM applications
                WHERE job_id = $1
                ORDER BY created_at DESC
            `,
      values: [jobId],
    };

    const result = await this._pool.query<ApplicationRecord>(query);

    // It seems dicoding take the empty value by returning the empty array
    // if (!result.rows.length) {
    //   throw new NotFoundError('No applications found for the user');
    // }

    return result.rows;
  }

  async getApplicationById(id: string): Promise<ApplicationRecord> {
    const query = {
      text: `
                SELECT id, user_id, job_id, status  
                FROM applications
                WHERE id = $1
            `,
      values: [id],
    };

    const result = await this._pool.query<ApplicationRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as ApplicationRecord;
  }

  async updateApplicationById(
    id: string,
    payload: UpdateApplicationInput,
  ): Promise<ApplicationRecord> {
    const query = {
      text: `
                UPDATE applications
                SET
                    status = $1,
                    updated_at = now()
                WHERE id = $2
                RETURNING id, user_id, job_id, status
            `,
      values: [payload.status, id],
    };

    const result = await this._pool.query<ApplicationRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as ApplicationRecord;
  }

  async deleteApplicationById(
    id: string,
  ): Promise<{ id: string; user_id: string; job_id: string }> {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1 RETURNING id, user_id, job_id',
      values: [id],
    };

    const result = await this._pool.query<{
      id: string;
      user_id: string;
      job_id: string;
    }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string; user_id: string; job_id: string };
  }
}

export default ApplicationsRepository;
