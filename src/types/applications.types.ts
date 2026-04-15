import { JobType, ExperienceLevel, LocationType } from './jobs.types';

export type ApplicationStatus =
  | 'pending'
  | 'reviewed'
  | 'accepted'
  | 'rejected';

export type CreateApplicationInput = {
  user_id: string;
  job_id: string;
  status?: ApplicationStatus;
};

export type UpdateApplicationInput = {
  status: ApplicationStatus;
};

export type ApplicationRecord = {
  id: string;
  user_id: string;
  job_id: string;
  status: ApplicationStatus;
  title: string | null;
  description: string | null;
  job_type: JobType | null;
  experience_level: ExperienceLevel | null;
  location_type: LocationType | null;
  location_city: string | null;
  is_salary_visible: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};

export type ApplicationResponse = {
  id: string;
  userId: string;
  jobId: string;
  status: ApplicationStatus;
  title: string | null;
  description: string | null;
  jobType: JobType | null;
  experienceLevel: ExperienceLevel | null;
  locationType: LocationType | null;
  locationCity: string | null;
  isSalaryVisible: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
};
