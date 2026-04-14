export type CreateCompanyInput = {
  name: string;
  location?: string;
  description?: string;
};

export type UpdateCompanyInput = CreateCompanyInput;

export type CompanyRecord = {
  id: string;
  name: string;
  location: string | null;
  description: string | null;
};

export type CompanyResponse = {
  id: string;
  name: string;
  location: string | null;
  description: string | null;
};
