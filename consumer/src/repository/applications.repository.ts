import { Pool } from 'pg';

type ApplicationRecord = {
  id: string;
  user_id: string;
  job_id: string;
  status: string;
  created_at: Date;
  applicant_name: string;
  applicant_email: string;
};

class ApplicationsRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async getApplicationById(id: string): Promise<ApplicationRecord> {
    const query = {
      text: `
                SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
                       u.name as applicant_name,
                       u.email as applicant_email
                FROM applications a
                JOIN users u ON a.user_id = u.id
                WHERE a.id = $1
            `,
      values: [id],
    };

    const result = await this._pool.query<ApplicationRecord>(query);

    if (!result.rows.length) {
      throw new Error('NotFound');
    }

    return result.rows[0] as ApplicationRecord;
  }

  async getOwnerJobFromApplicationId(
    id: string,
  ): Promise<{ owner_name: string; owner_email: string }> {
    // Get the User Owner Job which linked to CompanyId
    const query = {
      text: `
            SELECT u.name as owner_name, u.email as owner_email
                FROM applications a
                JOIN jobs j ON a.job_id = j.id
                JOIN companies c ON j.company_id = c.id
                JOIN users u ON c.user_id = u.id
                WHERE a.id = $1
            `,
      values: [id],
    };
    const result = await this._pool.query<{
      owner_name: string;
      owner_email: string;
    }>(query);

    if (!result.rows.length) {
      throw new Error('NotFound');
    }

    return result.rows[0] as { owner_name: string; owner_email: string };
  }
}

export default ApplicationsRepository;
