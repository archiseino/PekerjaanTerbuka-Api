export type DocumentType = 'resume' | 'cover_letter' | 'portfolio' | 'other';

export type CreateDocumentInput = {
  user_id: string;
  name: string;
  url: string;
  type?: DocumentType;
};

export type UpdateDocumentInput = {
  user_id: string;
  name: string;
  url: string;
  type?: DocumentType;
};

export type DocumentRecord = {
  id: string;
  user_id: string;
  name: string;
  url: string;
  type: DocumentType;
  created_at: Date;
  updated_at: Date;
};

export type DocumentResponse = {
  id: string;
  userId: string;
  name: string;
  url: string;
  type: DocumentType;
  createdAt: Date;
  updatedAt: Date;
};
