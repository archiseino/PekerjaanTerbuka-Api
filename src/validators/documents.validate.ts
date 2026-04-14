import { z } from 'zod';

const documentTypeEnum = z.enum([
  'resume',
  'cover_letter',
  'portfolio',
  'other',
]);

export const createDocumentSchema = z
  .object({
    user_id: z.string().min(1, 'Invalid user id format'),
    name: z
      .string({ error: 'Name is required' })
      .min(1, 'Name cannot be empty')
      .max(100, 'Name is too long'),
    url: z.url('URL is not valid'),
    type: documentTypeEnum.optional(),
  })
  .strict();

export const updateDocumentSchema = createDocumentSchema;

export const documentIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
