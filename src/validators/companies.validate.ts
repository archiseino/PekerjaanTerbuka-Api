import { z } from 'zod';

export const createCompanySchema = z
  .object({
    name: z
      .string({ error: 'Name is required' })
      .min(1, 'Name cannot be empty')
      .max(150, 'Name is too long'),
    location: z.string().max(150, 'Location is too long'),
    description: z.string().max(5000, 'Description is too long'),
  })
  .strict();

export const updateCompanySchema = createCompanySchema.partial();

export const companyIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
