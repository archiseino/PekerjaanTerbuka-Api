import UsersService from '@/services/users.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class UsersController {
  private readonly _usersService: UsersService;

  constructor(usersService = new UsersService()) {
    this._usersService = usersService;
  }

  createUser = async (req: Request, res: Response) => {
    const user = await this._usersService.createUser(req.body);
    return sendSuccess(res, user, 'User created successfully', 201);
  };

  getUsers = async (_req: Request, res: Response) => {
    const users = await this._usersService.getUsers();
    return sendSuccess(res, users, 'Users fetched successfully');
  };

  getUserById = async (req: Request, res: Response) => {
    const result = await this._usersService.getUserById(
      req.params['id'] as string,
    );
    res.setHeader(
      'X-Data-Source',
      result.meta?.fromCache ? 'cache' : 'database',
    );
    return sendSuccess(res, result.data, 'User fetched successfully');
  };

  updateUserById = async (req: Request, res: Response) => {
    const user = await this._usersService.updateUserById(
      req.params['id'] as string,
      req.body,
    );
    return sendSuccess(res, user, 'User updated successfully');
  };

  deleteUserById = async (req: Request, res: Response) => {
    const deleted = await this._usersService.deleteUserById(
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'User deleted successfully');
  };
}

export default UsersController;
