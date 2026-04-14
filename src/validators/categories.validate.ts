import { z } from 'zod';

export const createCategorySchema = z
  .object({
    name: z
      .string({ error: 'Name is required' })
      .min(1, 'Name cannot be empty')
      .max(100, 'Name is too long'),
  })
  .strict();

export const updateCategorySchema = createCategorySchema;

export const categoryIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
