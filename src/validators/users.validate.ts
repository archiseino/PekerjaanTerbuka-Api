// validators/users.validate.ts
import { z } from 'zod';

export const createUserSchema = z
  .object({
    name: z
      .string({ error: 'Name is required' })
      .min(1, 'Name cannot be empty')
      .max(100, 'Name is too long'),

    email: z.string({ error: 'Email is required' }).email('Email is not valid'),

    password: z
      .string({ error: 'Password is required' })
      .min(1, 'Password must be at least 1 characters')
      .max(100, 'Password is too long'),

    role: z.enum(['user', 'admin'], {
      error: 'Role must be user or admin',
    }),
  })
  .strict();

// Update schema is the same as create, even though it wasn't part of submission criteria
export const updateUserSchema = createUserSchema.partial();

export const userIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
