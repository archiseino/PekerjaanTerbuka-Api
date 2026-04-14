import { z } from 'zod';

const jobTypeEnum = z.enum([
  'full-time',
  'part-time',
  'contract',
  'internship',
  'remote',
]);

const experienceLevelEnum = z.enum([
  'junior',
  'mid',
  'senior',
  'lead',
  'executive',
]);

const locationTypeEnum = z.enum(['remote', 'onsite', 'hybrid']);
const jobStatusEnum = z.enum(['open', 'closed', 'draft']);

export const createJobSchema = z
  .object({
    company_id: z.string().min(1, 'Invalid company id format'),
    category_id: z.string().min(1, 'Invalid category id format'),
    title: z
      .string({ error: 'Title is required' })
      .min(1, 'Title cannot be empty')
      .max(200, 'Title is too long')
      .optional(),
    description: z
      .string({ error: 'Description is required' })
      .min(1, 'Description cannot be empty')
      .optional(),
    job_type: jobTypeEnum.optional(),
    experience_level: experienceLevelEnum.optional(),
    location_type: locationTypeEnum.optional(),
    location_city: z.string().max(120, 'Location city is too long').optional(),
    salary_min: z.int().nonnegative('Salary min cannot be negative').optional(),
    salary_max: z.int().nonnegative('Salary max cannot be negative').optional(),
    is_salary_visible: z.boolean().optional(),
    status: jobStatusEnum.optional(),
  })
  .strict();

// same as create job schema but all is optional for id company and category
export const updateJobSchema = createJobSchema.partial();

export const jobIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});

// Handle for the dicoding Job by Category / Company Id where the invalid are the string / not uuid.
export const jobIdCategoryCompanySchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});
