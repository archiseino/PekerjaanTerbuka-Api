import ProfileService from '@/services/profile.service';
import { UnauthorizedError } from '@/utils/errors';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class ProfileController {
  private readonly _profileService: ProfileService;

  constructor(profileService = new ProfileService()) {
    this._profileService = profileService;
  }

  // Type guard to validate the userId
  private getUserIdFromMiddleware(res: Response): string {
    const userId = res.locals['user'].id as string | undefined;
    if (typeof userId !== 'string' || userId.length === 0) {
      throw new UnauthorizedError('User id is missing from token payload');
    }
    return userId;
  }

  getProfile = async (_req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);
    const profile = await this._profileService.getProfileByUserId(userId);
    return sendSuccess(res, profile, 'Profile fetched successfully');
  };

  getProfileApplications = async (_req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);

    const applications =
      await this._profileService.getProfileApplicationsByUserId(userId);
    return sendSuccess(
      res,
      { applications: applications },
      'Profile applications fetched successfully',
    );
  };

  getProfileBookmarks = async (_req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);

    const bookmarks =
      await this._profileService.getProfileBookmarksByUserId(userId);
    return sendSuccess(
      res,
      { bookmarks: bookmarks },
      'Profile bookmarks fetched successfully',
    );
  };
}

export default ProfileController;
