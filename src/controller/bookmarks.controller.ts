import BookmarksService from '@/services/bookmarks.service';
import { UnauthorizedError } from '@/utils/errors';
import { sendSuccess } from '@/utils/response';
import { Request, Response } from 'express';

class BookmarksController {
  private readonly _bookmarksService: BookmarksService;

  constructor(bookmarksService = new BookmarksService()) {
    this._bookmarksService = bookmarksService;
  }

  // Type guard to validate the userId
  private getUserIdFromMiddleware(res: Response): string {
    const userId = res.locals['user'].id as string | undefined;
    if (typeof userId !== 'string' || userId.length === 0) {
      throw new UnauthorizedError('User id is missing from token payload');
    }
    return userId;
  }

  getBookmarks = async (_req: Request, res: Response) => {
    const bookmarks = await this._bookmarksService.getBookmarks();
    res.setHeader(
      'X-Data-Source',
      bookmarks.meta?.fromCache ? 'cache' : 'database',
    );
    return sendSuccess(
      res,
      { bookmarks: bookmarks.data },
      'Bookmarks fetched successfully',
    );
  };

  createBookmarkByJobAndUserId = async (req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);
    const bookmark = await this._bookmarksService.createBookmark({
      user_id: userId,
      job_id: req.params['id'] as string,
    });
    return sendSuccess(res, bookmark, 'Bookmark created successfully', 201);
  };

  getBookmarkByJobAndUserId = async (req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);
    const result = await this._bookmarksService.getBookmarkByUserAndJob(
      userId,
      req.params['id'] as string,
      req.params['bookmarkId'] as string,
    );
    res.setHeader(
      'X-Data-Source',
      result.meta?.fromCache ? 'cache' : 'database',
    );
    return sendSuccess(res, result.data, 'Bookmark fetched successfully');
  };

  deleteBookmarkByJobAndUserId = async (req: Request, res: Response) => {
    const userId = this.getUserIdFromMiddleware(res);
    const deleted = await this._bookmarksService.deleteBookmarkByUserAndJob(
      userId,
      req.params['id'] as string,
    );
    return sendSuccess(res, deleted, 'Bookmark deleted successfully');
  };
}

export default BookmarksController;
