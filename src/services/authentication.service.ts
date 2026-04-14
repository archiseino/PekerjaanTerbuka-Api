import AuthenticationRepository from '@/repository/authentication.repository';
import UsersService from '@/services/users.service';
import { InvariantError } from '@/utils/errors';
import TokenManager from '@/utils/tokenManager';
import {
  SignInput,
  SignResponse,
  RefreshAuthenticationInput,
  RefreshAuthenticationResponse,
} from '@/types/authentication.types';

class AuthenticationService {
  private readonly _authenticationRepository: AuthenticationRepository;
  private readonly _usersService: UsersService;

  constructor(
    authenticationRepository = new AuthenticationRepository(),
    usersService = new UsersService(),
  ) {
    this._authenticationRepository = authenticationRepository;
    this._usersService = usersService;
  }

  async login(payload: SignInput): Promise<SignResponse> {
    const userId = await this._usersService.getUsersCredentials(
      payload.email,
      payload.password,
    );

    const accessToken = TokenManager.generateAccessToken({ id: userId });
    const refreshToken = TokenManager.generateRefreshToken({
      id: userId,
    });

    await this._authenticationRepository.addToken(refreshToken);

    return { accessToken, refreshToken };
  }

  async refreshAuthentication(
    payload: RefreshAuthenticationInput,
  ): Promise<RefreshAuthenticationResponse> {
    // 1) Validate token signature
    let decoded: ReturnType<typeof TokenManager.verifyRefreshToken>;
    try {
      decoded = TokenManager.verifyRefreshToken(payload.refreshToken);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid token';
      throw new InvariantError(message);
    }

    // 2) Ensure token exists in storage (active refresh session)
    await this._authenticationRepository.verifyRefreshToken(
      payload.refreshToken,
    );

    if (typeof decoded !== 'object' || decoded === null) {
      throw new InvariantError('Invalid refresh token payload');
    }

    const userId = decoded['id'];
    if (typeof userId !== 'string' || userId.length === 0) {
      throw new InvariantError('Invalid refresh token payload');
    }

    const accessToken = TokenManager.generateAccessToken({ id: userId });
    return { accessToken };
  }

  async revokeToken(payload: RefreshAuthenticationInput): Promise<void> {
    await this._authenticationRepository.deleteRefreshToken(
      payload.refreshToken,
    );
  }
}

export default AuthenticationService;
