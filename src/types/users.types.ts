export type UserRole = 'user' | 'admin';

// What comes in from the HTTP request (validated by Zod)
export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

export type UpdateUserInput = CreateUserInput;

// What comes out of the DB
export type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password: string;
};

// What the API sends back to the client
export type UserResponse = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};
