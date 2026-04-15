import { z } from 'zod';

export const documentIdParamsSchema = z.object({
  id: z.string().min(1, 'Invalid id format'),
});

// Take the req.file data
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const uploadDocumentSchema = z.object({
  // Take the pdf extension
  originalname: z.string().regex(/\.pdf$/i, 'File is required to be PDF'),
  mimetype: z.literal('application/pdf', 'Only PDF files are allowed'),
  size: z.number().max(MAX_FILE_SIZE, 'File size must be under 5MB'),
});
