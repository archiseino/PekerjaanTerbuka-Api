import { ApplicationRecord } from '@/types/applications.types';
import { BookmarkRecord } from '@/types/bookmarks.types';

export type BookmarkWithJob = BookmarkRecord & {
  job_title: string;
  job_status: string;
};

export type ApplicationWithJob = ApplicationRecord & {
  job_title: string;
  job_status: string;
  job_company_id: string;
};
