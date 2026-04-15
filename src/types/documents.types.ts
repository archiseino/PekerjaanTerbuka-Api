export type DocumentType = 'resume' | 'cover_letter' | 'portfolio' | 'other';

export type CreateDocumentInput = {
  user_id: string;
  name: string;
  url: string;
  type?: DocumentType;
  filename?: string;
  original_name?: string;
  size?: number;
  mime_type?: string;
};

export type DocumentRecord = {
  id: string;
  user_id: string;
  name: string;
  url: string;
  type: DocumentType;
  filename: string;
  original_name: string;
  size: number;
  mime_type: string;
  created_at: Date;
  updated_at: Date;
};

export type DocumentResponse = {
  documentId: string;
  filename: string; // stored filename on server (e.g. 1234567890-abc.pdf)
  originalName: string; // original filename from client
  size: number; // file size in bytes
  name: string; // display name (may be same as originalName)
  url: string; // public url/path to file
  type: DocumentType;
  createdAt: Date;
  updatedAt: Date;
};
