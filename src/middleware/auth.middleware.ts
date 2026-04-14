import TokenManager from '@/utils/tokenManager';
import { InternalServerError, UnauthorizedError } from '@/utils/errors';
import { NextFunction, Request, Response } from 'express';

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new UnauthorizedError('Missing Authorization header'));
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new UnauthorizedError('Invalid Authorization header format'));
  }

  const accessTokenKey = process.env['ACCESS_TOKEN_KEY'];

  if (!accessTokenKey) {
    return next(new InternalServerError('ACCESS_TOKEN_KEY is not configured'));
  }

  try {
    const payload = TokenManager.verify(token, accessTokenKey);
    res.locals['user'] = payload;
    res.locals['accessToken'] = token;
    return next();
  } catch {
    return next(new UnauthorizedError('Access token tidak valid'));
  }
}
