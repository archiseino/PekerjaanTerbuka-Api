import jwt from 'jsonwebtoken';
import 'dotenv/config';
import { InternalServerError } from '@/utils/errors';

type TokenPayload = string | object | Buffer;

// Read all secrets once at startup — crash early if misconfigured
const env = {
  accessKey: process.env['ACCESS_TOKEN_KEY'] as string,
  refreshKey: process.env['REFRESH_TOKEN_KEY'] as string,
  accessExpiresIn: process.env['ACCESS_TOKEN_EXPIRES_IN'] as string,
} as const;

// Checking the value of the environment variables at runtime and throwing an error if any are missing
Object.entries(env).forEach(([key, value]) => {
  if (!value) throw new InternalServerError(`${key} is not configured`);
});

const sign = (
  payload: TokenPayload,
  secret: string,
  options?: jwt.SignOptions,
) => jwt.sign(payload, secret, options);

const verifyToken = (
  token: string,
  secret: string,
): jwt.JwtPayload | string => {
  // Let the caller decide what to do with the error
  return jwt.verify(token, secret);
};

const TokenManager = {
  generateAccessToken: (payload: TokenPayload) =>
    sign(payload, env.accessKey, {
      expiresIn: env.accessExpiresIn,
    } as jwt.SignOptions),

  generateRefreshToken: (payload: TokenPayload) =>
    sign(payload, env.refreshKey),

  verify: (token: string, secret: string) => verifyToken(token, secret),

  verifyRefreshToken: (token: string) => verifyToken(token, env.refreshKey),
};

export default TokenManager;
