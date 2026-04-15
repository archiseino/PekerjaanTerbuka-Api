// middleware/upload.middleware.ts
import { InvariantError } from '@/utils/errors';
import { generateId } from '@/utils/id';
import multer from 'multer';
import path from 'node:path';

export const MAX_PDF_SIZE_BYTES = 5 * 1024 * 1024;
const PDF_MIME_TYPE = 'application/pdf';
const uploadDirectory = path.resolve(process.cwd(), 'uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDirectory);
  },
  filename: (_req, _file, cb) => {
    cb(null, `${Date.now()}-${generateId()}.pdf`);
  },
});

const fileFilter: multer.Options['fileFilter'] = (_req, file, cb) => {
  const isPdfMime = file.mimetype === PDF_MIME_TYPE;
  const isPdfExtension =
    path.extname(file.originalname).toLowerCase() === '.pdf';

  if (!isPdfMime || !isPdfExtension) {
    cb(new InvariantError('File is required and must be a valid PDF'));
    return;
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_PDF_SIZE_BYTES },
});

export const uploadFileMiddleware = upload.single('document');
