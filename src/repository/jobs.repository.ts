import { NotFoundError } from '@/utils/errors';
import {
  CreateJobInput,
  GetJobsFilters,
  JobRecord,
  UpdateJobInput,
} from '@/types/jobs.types';
import { Pool } from 'pg';
import { generateId } from '@/utils/id';

class JobsRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  // Using uuid to only be changed since the postman require the invalid uuid to be string
  async addJob(payload: CreateJobInput): Promise<JobRecord> {
    const id = generateId();
    const query = {
      text: `
				INSERT INTO jobs (
					id,
					company_id,
					category_id,
					title,
					description,
					job_type,
					experience_level,
					location_type,
					location_city,
					salary_min,
					salary_max,
					is_salary_visible,
					status
				)
				VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
				RETURNING
					id,
					company_id,
					category_id,
					title,
					description,
					job_type,
					experience_level,
					location_type,
					location_city,
					salary_min,
					salary_max,
					is_salary_visible,
					status
			`,
      values: [
        id,
        payload.company_id,
        payload.category_id,
        payload.title,
        payload.description,
        payload.job_type ?? 'full-time',
        payload.experience_level ?? 'mid',
        payload.location_type ?? 'onsite',
        payload.location_city ?? null,
        payload.salary_min ?? null,
        payload.salary_max ?? null,
        payload.is_salary_visible ?? true,
        payload.status ?? 'open',
      ],
    };

    const result = await this._pool.query<JobRecord>(query);
    return result.rows[0] as JobRecord;
  }

  async getJobs(filters: GetJobsFilters = {}): Promise<JobRecord[]> {
    const values: string[] = [];
    const conditions: string[] = [];

    if (filters.title) {
      values.push(`%${filters.title}%`);
      conditions.push(`title ILIKE $${values.length}`);
    }

    if (filters.company_name) {
      values.push(`%${filters.company_name}%`);
      conditions.push(`companies.name ILIKE $${values.length}`);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = {
      text: `
				SELECT
					jobs.id,
					companies.name AS company_name,
					jobs.category_id,
					jobs.title,
					jobs.description,
					jobs.job_type,
					jobs.experience_level,
					jobs.location_type,
					jobs.location_city,
					jobs.salary_min,
					jobs.salary_max,
					jobs.is_salary_visible,
					jobs.status
				FROM jobs JOIN companies ON jobs.company_id = companies.id
				${whereClause}
				ORDER BY jobs.id DESC
			`,
      values,
    };

    const result = await this._pool.query<JobRecord>(query);
    return result.rows;
  }

  async getJobByCompanyOrCategoryId({
    column,
    value,
  }: {
    column: 'company_id' | 'category_id';
    value: string;
  }): Promise<JobRecord[]> {
    const query = {
      text: `
				SELECT
					id,
					company_id,
					category_id,
					title,
					description,
					job_type,
					experience_level,
					location_type,
					location_city,
					salary_min,
					salary_max,
					is_salary_visible,
					status
				FROM jobs 
				WHERE ${column} = $1
				ORDER BY id DESC
			`,
      values: [value],
    };

    const result = await this._pool.query<JobRecord>(query);

    // Two path either throw the error or return empty array if no bookmarks found for the user
    // Dicoding it seems take the empty array as return
    // if (!result.rows.length) {
    //   throw new NotFoundError('No bookmarks found for the user');
    // }

    return result.rows;
  }

  async getJobById(id: string): Promise<JobRecord> {
    const query = {
      text: `
				SELECT
					id,
					company_id,
					category_id,
					title,
					description,
					job_type,
					experience_level,
					location_type,
					location_city,
					salary_min,
					salary_max,
					is_salary_visible,
					status
				FROM jobs
				WHERE id = $1
			`,
      values: [id],
    };

    const result = await this._pool.query<JobRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as JobRecord;
  }

  async updateJobById(id: string, payload: UpdateJobInput): Promise<JobRecord> {
    const query = {
      text: `
				UPDATE jobs
				SET
					company_id = COALESCE($1, company_id),
					category_id = COALESCE($2, category_id),
					title = COALESCE($3, title),
					description = COALESCE($4, description),
					job_type = COALESCE($5, job_type),
					experience_level = COALESCE($6, experience_level),
					location_type = COALESCE($7, location_type),
					location_city = COALESCE($8, location_city),
					salary_min = COALESCE($9, salary_min),
					salary_max = COALESCE($10, salary_max),
					is_salary_visible = COALESCE($11, is_salary_visible),
					status = COALESCE($12, status),
					updated_at = now()
				WHERE id = $13
				RETURNING
					id,
					company_id,
					category_id,
					title,
					description,
					job_type,
					experience_level,
					location_type,
					location_city,
					salary_min,
					salary_max,
					is_salary_visible,
					status
			`,
      values: [
        payload.company_id,
        payload.category_id,
        payload.title,
        payload.description,
        payload.job_type,
        payload.experience_level,
        payload.location_type,
        payload.location_city ?? null,
        payload.salary_min ?? null,
        payload.salary_max ?? null,
        payload.is_salary_visible,
        payload.status,
        id,
      ],
    };

    const result = await this._pool.query<JobRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as JobRecord;
  }

  async deleteJobById(id: string): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default JobsRepository;
