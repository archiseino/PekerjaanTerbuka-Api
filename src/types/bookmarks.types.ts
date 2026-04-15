import {
  JobType,
  ExperienceLevel,
  LocationType,
  JobStatus,
} from './jobs.types';

export type CreateBookmarkInput = {
  user_id: string;
  job_id: string;
};

export type BookmarkRecord = {
  id: string;
  user_id: string;
  job_id: string;
  name: string | null;
  email: string | null;
  role: string | null;
  title: string | null;
  description: string | null;
  company_id: string | null;
  job_type: JobType | null;
  experience_level: ExperienceLevel | null;
  location_type: LocationType | null;
  location_city: string | null;
  salary_min: number | null;
  salary_max: number | null;
  is_salary_visible: boolean | null;
  status: JobStatus | null;
  created_at: string | null;
  updated_at: string | null;
};

export type BookmarkResponse = {
  id: string;
  userId: string;
  jobId: string;
  name: string | null;
  email: string | null;
  role: string | null;
  title: string | null;
  description: string | null;
  job_type: JobType | null;
  experience_level: ExperienceLevel | null;
  location_type: LocationType | null;
  location_city: string | null;
  salary_min: number | null;
  salary_max: number | null;
  is_salary_visible: boolean | null;
  status: JobStatus | null;
  created_at: string | null;
  updated_at: string | null;
};
