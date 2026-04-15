import bcrypt from 'bcrypt';
import UsersRepository from '@/repository/users.repository';
import cacheService from '@/config/redis';
import {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
} from '@/types/users.types';
import { InvariantError, UnauthorizedError } from '@/utils/errors';
import { ServiceResult } from '@/utils/wrapper';

class UsersService {
  private readonly _usersRepository: UsersRepository;

  constructor(usersRepository = new UsersRepository()) {
    this._usersRepository = usersRepository;
  }

  async createUser(payload: CreateUserInput): Promise<UserRecord> {
    const hashedPassword = await bcrypt.hash(payload.password, 10);
    return this._usersRepository.addUser({
      ...payload,
      password: hashedPassword,
    });
  }

  async getUsers(): Promise<UserRecord[]> {
    return this._usersRepository.getUsers();
  }

  async getUserById(id: string): Promise<ServiceResult<UserRecord>> {
    const cacheKey = `user:${id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        return {
          data: JSON.parse(cached) as UserRecord,
          meta: { fromCache: true },
        };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }
    const user = await this._usersRepository.getUserById(id);
    try {
      await cacheService.set(cacheKey, JSON.stringify(user), 3600);
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return { data: user, meta: { fromCache: false } };
  }

  async getUsersCredentials(email: string, password: string): Promise<string> {
    const { id, password: hashedPassword } =
      await this._usersRepository.verifyCrendentials(email);

    const isPasswordValid = await bcrypt.compare(password, hashedPassword);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    return id;
  }

  async updateUserById(
    id: string,
    payload: UpdateUserInput,
  ): Promise<UserRecord> {
    const hashedPassword = await bcrypt.hash(payload.password, 10);
    await cacheService.del(`user:${id}`);
    return this._usersRepository.updateUserById(id, {
      ...payload,
      password: hashedPassword,
    });
  }

  async deleteUserById(id: string): Promise<{ id: string }> {
    return this._usersRepository.deleteUserById(id);
  }
}

export default UsersService;
