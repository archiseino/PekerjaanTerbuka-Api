import AuthenticationService from '@/services/authentication.service';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class AuthenticationController {
  private readonly _authenticationService: AuthenticationService;

  constructor(authenticationService = new AuthenticationService()) {
    this._authenticationService = authenticationService;
  }

  login = async (req: Request, res: Response) => {
    const auth = await this._authenticationService.login(req.body);
    return sendSuccess(res, auth, 'Login success', 200);
  };

  refreshAuthentication = async (req: Request, res: Response) => {
    const auth = await this._authenticationService.refreshAuthentication(
      req.body,
    );
    return sendSuccess(res, auth, 'Authentication refreshed successfully', 200);
  };

  revokeToken = async (req: Request, res: Response) => {
    await this._authenticationService.revokeToken(req.body);
    return sendSuccess(res, null, 'Token revoked successfully', 200);
  };
}

export default AuthenticationController;
