import { z } from 'zod';

const applicationStatusEnum = z.enum([
  'pending',
  'reviewed',
  'accepted',
  'rejected',
]);

export const createApplicationSchema = z
  .object({
    user_id: z.string().min(1, 'Invalid user id format'),
    job_id: z.string().min(1, 'Invalid job id format').optional(),
    status: applicationStatusEnum.optional(),
  })
  .strict();

export const updateApplicationSchema = z
  .object({
    status: applicationStatusEnum,
  })
  .strict();

export const applicationIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});

export const applicationUserParamsSchema = z.object({
  userId: z.string().min(1, 'Invalid user id format'),
});

export const applicationJobParamsSchema = z.object({
  jobId: z.string().min(1, 'Invalid job id format'),
});

// Handle for the dicoding Job by Category / Company Id where the invalid are the string / not uuid.
export const applicationUserJobSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
