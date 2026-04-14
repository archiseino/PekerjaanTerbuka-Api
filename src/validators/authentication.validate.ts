import { z } from 'zod';

export const loginSchema = z
  .object({
    email: z.string({ error: 'Email is required' }).email('Email is not valid'),
    password: z
      .string({ error: 'Password is required' })
      .min(1, 'Password must be at least 1 characters'),
  })
  .strict();

export const refreshAuthenticationSchema = z
  .object({
    refreshToken: z
      .string({ error: 'Refresh token is required' })
      .min(1, 'Refresh token cannot be empty'),
  })
  .strict();
