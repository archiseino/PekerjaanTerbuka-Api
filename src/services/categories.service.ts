import CategoriesRepository from '@/repository/categories.repository';
import {
  CategoryRecord,
  CreateCategoryInput,
  UpdateCategoryInput,
} from '@/types/categories.types';

class CategoriesService {
  private readonly _categoriesRepository: CategoriesRepository;

  constructor(categoriesRepository = new CategoriesRepository()) {
    this._categoriesRepository = categoriesRepository;
  }

  async createCategory(payload: CreateCategoryInput): Promise<CategoryRecord> {
    return this._categoriesRepository.addCategory(payload);
  }

  async getCategories(): Promise<CategoryRecord[]> {
    return this._categoriesRepository.getCategories();
  }

  async getCategoryById(id: string): Promise<CategoryRecord> {
    return this._categoriesRepository.getCategoryById(id);
  }

  async updateCategoryById(
    id: string,
    payload: UpdateCategoryInput,
  ): Promise<CategoryRecord> {
    return this._categoriesRepository.updateCategoryById(id, payload);
  }

  async deleteCategoryById(id: string): Promise<{ id: string }> {
    return this._categoriesRepository.deleteCategoryById(id);
  }
}

export default CategoriesService;
