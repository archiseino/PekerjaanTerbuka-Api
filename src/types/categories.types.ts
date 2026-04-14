export type CreateCategoryInput = {
  name: string;
};

export type UpdateCategoryInput = CreateCategoryInput;

export type CategoryRecord = {
  id: string;
  name: string;
};

export type CategoryResponse = {
  id: string;
  name: string;
};
