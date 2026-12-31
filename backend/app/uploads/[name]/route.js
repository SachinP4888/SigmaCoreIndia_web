import fs from 'fs/promises';
import path from 'path';
import { UPLOAD_DIR, OLD_UPLOAD_DIR } from '@/lib/uploads';

const TYPES = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif',
  pdf: 'application/pdf', doc: 'application/msword', xls: 'application/vnd.ms-excel',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

export async function GET(req, { params }) {
  const { name } = await params;
  const type = TYPES[path.extname(name).slice(1).toLowerCase()];
  if (!type || name !== path.basename(name)) return new Response('Not found', { status: 404 });

  for (const dir of [UPLOAD_DIR, OLD_UPLOAD_DIR]) {
    try {
      const file = await fs.readFile(path.join(dir, name));
      return new Response(file, { headers: { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' } });
    } catch {
      // try the next folder
    }
  }
  return new Response('Not found', { status: 404 });
}
