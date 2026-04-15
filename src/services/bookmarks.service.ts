import BookmarksRepository from '@/repository/bookmarks.repository';
import { BookmarkRecord, CreateBookmarkInput } from '@/types/bookmarks.types';
import cacheService from '@/config/redis';
import { InvariantError } from '@/utils/errors';
import { ServiceResult } from '@/utils/wrapper';

class BookmarksService {
  private readonly _bookmarksRepository: BookmarksRepository;

  constructor(bookmarksRepository = new BookmarksRepository()) {
    this._bookmarksRepository = bookmarksRepository;
  }

  async createBookmark(payload: CreateBookmarkInput): Promise<BookmarkRecord> {
    const bookmark = await this._bookmarksRepository.addBookmark(payload);
    try {
      if (payload.user_id) {
        await cacheService.del(`bookmarks:user:${payload.user_id}`);
      }
      await cacheService.del('bookmarks:all');
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }
    return bookmark;
  }

  async getBookmarks(): Promise<ServiceResult<BookmarkRecord[]>> {
    try {
      const cached = await cacheService.get('bookmarks:all');
      if (cached) {
        return {
          data: JSON.parse(cached) as BookmarkRecord[],
          meta: { fromCache: true },
        };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }
    const bookmarks = await this._bookmarksRepository.getBookmarks();

    try {
      await cacheService.set('bookmarks:all', JSON.stringify(bookmarks), 3600);
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }
    return { data: bookmarks, meta: { fromCache: false } };
  }

  async getBookmarkByUserAndJob(
    userId: string,
    jobId: string,
    bookmarkId: string,
  ): Promise<ServiceResult<BookmarkRecord>> {
    try {
      const cacheKey = `bookmarks:user:${userId}`;
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as BookmarkRecord;
        return { data: parsed, meta: { fromCache: true } };
      }
    } catch (err) {
      throw new InvariantError(`${err} - Cache get failed`);
    }

    const bookmark = await this._bookmarksRepository.getBookmarkByUserAndJob(
      userId,
      jobId,
      bookmarkId,
    );
    try {
      await cacheService.set(
        `bookmarks:user:${userId}`,
        JSON.stringify(bookmark),
        3600,
      );
    } catch (err) {
      throw new InvariantError(`${err} - Cache set failed`);
    }

    return { data: bookmark, meta: { fromCache: false } };
  }

  async deleteBookmarkByUserAndJob(
    userId: string,
    jobId: string,
  ): Promise<{ id: string }> {
    const deleted = await this._bookmarksRepository.deleteBookmarkByUserAndJob(
      userId,
      jobId,
    );
    try {
      await cacheService.del(`bookmarks:all`);
      await cacheService.del(`bookmarks:user:${userId}`);
    } catch (err) {
      throw new InvariantError(`${err} - Cache delete failed`);
    }
    return deleted;
  }
}

export default BookmarksService;
