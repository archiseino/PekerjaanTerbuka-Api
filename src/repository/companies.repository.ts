import { NotFoundError } from '@/utils/errors';
import {
  CompanyRecord,
  CreateCompanyInput,
  UpdateCompanyInput,
} from '@/types/companies.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class CompaniesRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addCompany(
    userId: string,
    payload: CreateCompanyInput,
  ): Promise<CompanyRecord> {
    const id = generateId();
    const query = {
      text: `
				INSERT INTO companies (id, name, location, description, user_id)
				VALUES ($1, $2, $3, $4, $5)
				RETURNING id, name, location, description
			`,
      values: [
        id,
        payload.name,
        payload.location ?? null,
        payload.description ?? null,
        userId,
      ],
    };

    const result = await this._pool.query<CompanyRecord>(query);
    return result.rows[0] as CompanyRecord;
  }

  async getCompanies(): Promise<CompanyRecord[]> {
    const query = {
      text: `
				SELECT id, name, location, description, created_at, updated_at
				FROM companies
				ORDER BY created_at DESC
			`,
    };

    const result = await this._pool.query<CompanyRecord>(query);
    return result.rows;
  }

  async getCompanyById(id: string): Promise<CompanyRecord> {
    const query = {
      text: `
				SELECT id, name, location, description
				FROM companies
				WHERE id = $1
			`,
      values: [id],
    };

    const result = await this._pool.query<CompanyRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as CompanyRecord;
  }

  async updateCompanyById(
    id: string,
    payload: UpdateCompanyInput,
  ): Promise<CompanyRecord> {
    const query = {
      text: `
				UPDATE companies
				SET
					name = $1,
					location = $2,
					description = $3,
					updated_at = now()
				WHERE id = $4
				RETURNING id, name, location, description
			`,
      values: [
        payload.name,
        payload.location ?? null,
        payload.description ?? null,
        id,
      ],
    };

    const result = await this._pool.query<CompanyRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as CompanyRecord;
  }

  async deleteCompanyById(id: string): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default CompaniesRepository;
