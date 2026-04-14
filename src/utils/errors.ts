export class ClientError extends Error {
  statusCode: number;
  errors?: { field: string; message: string }[] | undefined;

  constructor(
    message: string,
    statusCode: number,
    errors?: { field: string; message: string }[],
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export class InvariantError extends ClientError {
  constructor(message: string, errors?: { field: string; message: string }[]) {
    super(message, 400, errors);
  }
}

export class NotFoundError extends ClientError {
  constructor(message: string) {
    super(message, 404);
  }
}

export class UnauthorizedError extends ClientError {
  constructor(message: string) {
    super(message, 401);
  }
}

export class ForbiddenError extends ClientError {
  constructor(message: string) {
    super(message, 403);
  }
}

export class InternalServerError extends ClientError {
  constructor(message: string) {
    super(message, 500);
  }
}
