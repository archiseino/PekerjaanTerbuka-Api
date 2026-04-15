import { NotFoundError } from '@/utils/errors';
import {
  CategoryRecord,
  CreateCategoryInput,
  UpdateCategoryInput,
} from '@/types/categories.types';
import { generateId } from '@/utils/id';
import { Pool } from 'pg';

class CategoriesRepository {
  public readonly _pool: Pool;

  constructor() {
    this._pool = new Pool();
  }

  async addCategory(payload: CreateCategoryInput): Promise<CategoryRecord> {
    const id = generateId();
    const query = {
      text: `
				INSERT INTO categories (id, name)
				VALUES ($1, $2)
				RETURNING id, name
			`,
      values: [id, payload.name],
    };

    const result = await this._pool.query<CategoryRecord>(query);
    return result.rows[0] as CategoryRecord;
  }

  async getCategories(): Promise<CategoryRecord[]> {
    const query = {
      text: `
				SELECT id, name, created_at, updated_at
				FROM categories
				ORDER BY created_at DESC
			`,
    };

    const result = await this._pool.query<CategoryRecord>(query);
    return result.rows;
  }

  async getCategoryById(id: string): Promise<CategoryRecord> {
    const query = {
      text: `
				SELECT id, name
				FROM categories
				WHERE id = $1
			`,
      values: [id],
    };

    const result = await this._pool.query<CategoryRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as CategoryRecord;
  }

  async updateCategoryById(
    id: string,
    payload: UpdateCategoryInput,
  ): Promise<CategoryRecord> {
    const query = {
      text: `
				UPDATE categories
				SET
					name = $1,
					updated_at = now()
				WHERE id = $2
				RETURNING id, name
			`,
      values: [payload.name, id],
    };

    const result = await this._pool.query<CategoryRecord>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as CategoryRecord;
  }

  async deleteCategoryById(id: string): Promise<{ id: string }> {
    const query = {
      text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query<{ id: string }>(query);

    if (!result.rows.length) {
      throw new NotFoundError('NotFound');
    }

    return result.rows[0] as { id: string };
  }
}

export default CategoriesRepository;
