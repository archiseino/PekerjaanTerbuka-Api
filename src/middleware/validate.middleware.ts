// middleware/validate.middleware.ts
import { InvariantError, NotFoundError } from '@/utils/errors';
import { NextFunction, Request, Response } from 'express';
import { ZodIssue, ZodTypeAny } from 'zod';

type ValidationTarget = 'body' | 'params' | 'query';

const formatIssues = (issues: ZodIssue[]) =>
  issues.map(({ path, message }) => ({
    field: path.join('.') || 'value',
    message,
  }));

const buildError = (target: ValidationTarget, issues: ZodIssue[]) => {
  if (target === 'params') {
    return new NotFoundError('Resource not found');
  }
  return new InvariantError('Validation failed', formatIssues(issues));
};

export function validateMiddleware<T extends ZodTypeAny>(
  schema: T,
  target: ValidationTarget = 'body',
) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return next(buildError(target, result.error.issues));
    }

    req[target] = result.data;
    return next();
  };
}
