export type JobType =
  | 'full-time'
  | 'part-time'
  | 'contract'
  | 'internship'
  | 'remote';

export type ExperienceLevel =
  | 'junior'
  | 'mid'
  | 'senior'
  | 'lead'
  | 'executive';

export type LocationType = 'remote' | 'onsite' | 'hybrid';

export type JobStatus = 'open' | 'closed' | 'draft';

export type CreateJobInput = {
  company_id: string;
  category_id: string;
  title: string;
  description: string;
  job_type?: JobType;
  experience_level?: ExperienceLevel;
  location_type?: LocationType;
  location_city?: string;
  salary_min?: number;
  salary_max?: number;
  is_salary_visible?: boolean;
  status?: JobStatus;
};

export type UpdateJobInput = Partial<CreateJobInput>;

export type GetJobsFilters = {
  title?: string;
  company_id?: string;
  category_id?: string;
  company_name?: string;
  category_name?: string;
};

export type JobRecord = {
  id: string;
  company_id: string;
  category_id: string;
  title: string;
  description: string;
  job_type: JobType;
  experience_level: ExperienceLevel;
  location_type: LocationType;
  location_city: string | null;
  salary_min: number | null;
  salary_max: number | null;
  is_salary_visible: boolean;
  status: JobStatus;
};

export type JobResponse = {
  id: string;
  companyId: string;
  categoryId: string;
  title: string;
  description: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  locationType: LocationType;
  locationCity: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  isSalaryVisible: boolean;
  status: JobStatus;
};
