export type CreateCategoryInput = {
  name: string;
};

export type UpdateCategoryInput = CreateCategoryInput;

export type CategoryRecord = {
  id: string;
  name: string;
  created_at: string | null;
  updated_at: string | null;
};

export type CategoryResponse = {
  id: string;
  name: string;
  created_at: string | null;
  updated_at: string | null;
};
