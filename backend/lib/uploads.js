import path from 'path';

// Set UPLOAD_DIR to a permanent folder on your server.
export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads'));
// Files uploaded before this change
export const OLD_UPLOAD_DIR = path.resolve(process.cwd(), '../frontend/public/uploads');
