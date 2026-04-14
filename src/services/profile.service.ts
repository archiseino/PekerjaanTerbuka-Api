import ProfileRepository from '@/repository/profile.repository';
import { ApplicationWithJob, BookmarkWithJob } from '@/types/profile.types';
import { UserRecord } from '@/types/users.types';

class ProfileService {
  private readonly _profileRepository: ProfileRepository;

  constructor(profileRepository = new ProfileRepository()) {
    this._profileRepository = profileRepository;
  }

  async getProfileByUserId(userId: string): Promise<UserRecord> {
    return this._profileRepository.getUserById(userId);
  }

  async getProfileApplicationsByUserId(
    userId: string,
  ): Promise<ApplicationWithJob[]> {
    return this._profileRepository.getApplicationsByUserId(userId);
  }

  async getProfileBookmarksByUserId(
    userId: string,
  ): Promise<BookmarkWithJob[]> {
    return this._profileRepository.getBookmarksByUserId(userId);
  }
}

export default ProfileService;
