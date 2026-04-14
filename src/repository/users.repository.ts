import { NotFoundError, UnauthorizedError } from '@/utils/errors';
import {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
} from '@/types/users.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class UsersRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addUser(payload: CreateUserInput): Promise<UserRecord> {
    const id = generateId();
    const query = {
      text: `
        INSERT INTO users (id, name, email, password, role)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, name, email, role
      `,
      values: [id, payload.name, payload.email, payload.password, payload.role],
    };

    const result = await this._pool.query<UserRecord>(query);
    return result.rows[0] as UserRecord;
  }

  async getUsers(): Promise<UserRecord[]> {
    const query = {
      text: `
        SELECT id, name, email, role
        FROM users
        ORDER BY id DESC
      `,
    };

    const result = await this._pool.query<UserRecord>(query);
    return result.rows;
  }

  async verifyCrendentials(email: string): Promise<UserRecord> {
    const query = {
      text: `
        SELECT id, name, email, password, role
        FROM users
        WHERE email = $1
      `,
      values: [email],
    };

    const result = await this._pool.query<UserRecord>(query);
    if (!result.rows.length) {
      throw new UnauthorizedError('Invalid credentials');
    }
    return result.rows[0] as UserRecord;
  }

  async getUserById(id: string): Promise<UserRecord> {
    const query = {
      text: `
        SELECT id, name, email, role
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

  async updateUserById(
    id: string,
    payload: UpdateUserInput,
  ): Promise<UserRecord> {
    const query = {
      text: `
        UPDATE users
        SET
          name = $1,
          email = $2,
          password = $3,
          role = $4,
          updated_at = now()
        WHERE id = $5
        RETURNING id, name, email, role
      `,
      values: [payload.name, payload.email, payload.password, payload.role, id],
    };

    const result = await this._pool.query<UserRecord>(query);
    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as UserRecord;
  }

  async deleteUserById(id: string): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM users WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default UsersRepository;
