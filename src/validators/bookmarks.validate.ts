import { z } from 'zod';

export const createBookmarkSchema = z
  .object({
    user_id: z.string().min(1, 'Invalid user id format'),
    job_id: z.string().min(1, 'Invalid job id format'),
  })
  .strict();

export const updateBookmarkSchema = createBookmarkSchema;

export const bookmarkIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});

export const bookmarkUserParamsSchema = z.object({
  userId: z.string().min(1, 'Invalid user id format'),
});

export const bookmarkJobUserParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
  userId: z.string().min(1, 'Invalid user id format'),
});

export const bookmarkJobParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});

export const bookmarkJobBookmarkParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
  bookmarkId: z.string().min(1, 'Invalid bookmark id format'),
});
