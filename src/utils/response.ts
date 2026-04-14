import { Response } from 'express';

interface ApiResponse<T> {
  status: 'success' | 'failed';
  message: string;
  data: T | null;
  errors?: { field: string; message: string }[];
}

const buildResponse = <T>(
  res: Response,
  data: T | null,
  message: string,
  statusCode: number,
  errors?: { field: string; message: string }[],
): Response => {
  const body: ApiResponse<T> = {
    status: statusCode < 400 ? 'success' : 'failed',
    message,
    data,
    ...(errors && { errors }), // only include if present
  };
  return res.status(statusCode).json(body);
};

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
) => buildResponse(res, data, message, statusCode);

export const sendError = (
  res: Response,
  message: string,
  statusCode = 500,
  errors?: { field: string; message: string }[],
) => buildResponse(res, null, message, statusCode, errors);
