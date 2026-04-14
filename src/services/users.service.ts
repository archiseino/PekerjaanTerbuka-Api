import bcrypt from 'bcrypt';
import UsersRepository from '@/repository/users.repository';
import {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
} from '@/types/users.types';
import { UnauthorizedError } from '@/utils/errors';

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

  async getUserById(id: string): Promise<UserRecord> {
    return this._usersRepository.getUserById(id);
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
