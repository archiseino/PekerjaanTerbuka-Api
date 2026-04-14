import { InvariantError } from '@/utils/errors';
import { AuthenticationRecord } from '@/types/authentication.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class AuthenticationRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addToken(token: string): Promise<AuthenticationRecord> {
    const id = generateId();
    const query = {
      text: `
				INSERT INTO authentication (id, token)
				VALUES ($1, $2)
				RETURNING id, token
			`,
      values: [id, token],
    };

    const result = await this._pool.query<AuthenticationRecord>(query);
    return result.rows[0] as AuthenticationRecord;
  }

  async verifyRefreshToken(token: string): Promise<void> {
    const query = {
      text: 'SELECT 1 FROM authentication WHERE token = $1 LIMIT 1',
      values: [token],
    };

    const result = await this._pool.query(query);
    if (!result.rows.length) {
      throw new InvariantError('Refresh token not found');
    }
  }

  async deleteRefreshToken(token: string): Promise<void> {
    const query = {
      text: 'DELETE FROM authentication WHERE token = $1 RETURNING token',
      values: [token],
    };

    const result = await this._pool.query<{ token: string }>(query);

    if (!result.rows.length) {
      throw new InvariantError('Refresh token not found');
    }
  }
}

export default AuthenticationRepository;
