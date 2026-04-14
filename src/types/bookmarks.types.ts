export type CreateBookmarkInput = {
  user_id: string;
  job_id: string;
};

export type BookmarkRecord = {
  id: string;
  user_id: string;
  job_id: string;
};

export type BookmarkResponse = {
  id: string;
  userId: string;
  jobId: string;
};
