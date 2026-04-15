// middleware/validate.middleware.ts
import { InvariantError, NotFoundError } from '@/utils/errors';
import { NextFunction, Request, Response } from 'express';
import { ZodIssue, ZodTypeAny } from 'zod';

type ValidationTarget = 'body' | 'params' | 'query' | 'file';

const formatIssues = (issues: ZodIssue[]) =>
  issues.map(({ path, message }) => ({
    field: path.join('.') || 'value',
    message,
  }));

const buildError = (target: ValidationTarget, issues: ZodIssue[]) => {
  if (target === 'params') {
    return new NotFoundError('Resource not found');
  }
  if (target === 'file') {
    return new InvariantError(
      'File required and must be a valid PDF',
      formatIssues(issues),
    );
  }
  return new InvariantError('Validation failed', formatIssues(issues));
};

export function validateMiddleware<T extends ZodTypeAny>(
  schema: T,
  target: ValidationTarget = 'body',
) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const payload = target === 'file' ? req.file : req[target];
    const result = schema.safeParse(payload);

    if (!result.success) {
      return next(buildError(target, result.error.issues));
    }

    if (target !== 'file') {
      req[target] = result.data;
    }

    return next();
  };
}
