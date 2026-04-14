import CategoriesService from '@/services/categories.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class CategoriesController {
  private readonly _categoriesService: CategoriesService;

  constructor(categoriesService = new CategoriesService()) {
    this._categoriesService = categoriesService;
  }

  createCategory = async (req: Request, res: Response) => {
    const category = await this._categoriesService.createCategory(req.body);
    return sendSuccess(res, category, 'Category created successfully', 201);
  };

  getCategories = async (_req: Request, res: Response) => {
    const categories = await this._categoriesService.getCategories();
    return sendSuccess(
      res,
      { categories: categories },
      'Categories fetched successfully',
    );
  };

  getCategoryById = async (req: Request, res: Response) => {
    const category = await this._categoriesService.getCategoryById(
      req.params['id'] as string,
    );
    return sendSuccess(res, category, 'Category fetched successfully');
  };

  updateCategoryById = async (req: Request, res: Response) => {
    const category = await this._categoriesService.updateCategoryById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, category, 'Category updated successfully');
  };

  deleteCategoryById = async (req: Request, res: Response) => {
    const deleted = await this._categoriesService.deleteCategoryById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Category deleted successfully');
  };
}

export default CategoriesController;
