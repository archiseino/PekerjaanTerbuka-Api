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
};

export type ApplicationResponse = {
  id: string;
  userId: string;
  jobId: string;
  status: ApplicationStatus;
};
