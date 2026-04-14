import BookmarksRepository from '@/repository/bookmarks.repository';
import { BookmarkRecord, CreateBookmarkInput } from '@/types/bookmarks.types';

class BookmarksService {
  private readonly _bookmarksRepository: BookmarksRepository;

  constructor(bookmarksRepository = new BookmarksRepository()) {
    this._bookmarksRepository = bookmarksRepository;
  }

  async createBookmark(payload: CreateBookmarkInput): Promise<BookmarkRecord> {
    return this._bookmarksRepository.addBookmark(payload);
  }

  async getBookmarks(): Promise<BookmarkRecord[]> {
    return this._bookmarksRepository.getBookmarks();
  }

  async getBookmarkByUserAndJob(
    userId: string,
    jobId: string,
    bookmarkId: string,
  ): Promise<BookmarkRecord> {
    return this._bookmarksRepository.getBookmarkByUserAndJob(
      userId,
      jobId,
      bookmarkId,
    );
  }

  async deleteBookmarkByUserAndJob(
    userId: string,
    jobId: string,
  ): Promise<{ id: string }> {
    return this._bookmarksRepository.deleteBookmarkByUserAndJob(userId, jobId);
  }
}

export default BookmarksService;
