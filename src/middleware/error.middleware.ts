import { ClientError } from '@/utils/errors';
import logger from '@/utils/logger';
import { sendError } from '@/utils/response';
import { NextFunction, Request, Response } from 'express';
import { MulterError } from 'multer';
import { DatabaseError } from 'pg';

const PG_CODES = {
  unique_violation: '23505',
  foreign_key_violation: '23503',
  not_null_violation: '23502',
  invalidUUid: '22P02',
} as const;

const handleError = (err: DatabaseError, res: Response) => {
  if (err.code === PG_CODES.unique_violation) {
    const message =
      err.constraint === 'users_email_key'
        ? 'Email already registered'
        : 'Duplicate data violates unique constraint';

    return sendError(res, message, 400);
  }
  if (err.code === PG_CODES.foreign_key_violation)
    return sendError(res, 'Related resource does not exist', 400);
  if (err.code === PG_CODES.not_null_violation)
    return sendError(res, 'Required database field is missing', 400);
  if (err.code === PG_CODES.invalidUUid)
    return sendError(res, 'Invalid UUID format', 400);
  throw err;
};

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  void _next; // to satisfy the unused parameter lint rule

  if (err instanceof MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return sendError(res, 'File size exceeds 5 MB limit', 400);
    }

    return sendError(res, `File upload error: ${err.code}`, 400);
  }

  if (err instanceof DatabaseError) {
    return handleError(err, res);
  }

  if (err instanceof ClientError) {
    return sendError(res, err.message, err.statusCode, err.errors);
  }

  logger.error('[Unhandled Error]', { err });
  const message = err instanceof Error ? err.message : 'Internal Server Error';
  return sendError(res, message, 500);
}
