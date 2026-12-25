import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { currentAdmin, fail } from '@/lib/auth';

const ALLOWED = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'pdf', 'doc', 'docx', 'xls', 'xlsx']);

export async function POST(req) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);

  const formData = await req.formData();
  const file = formData.get('file');
  if (!file || typeof file === 'string') return fail('No file received.');
  if (file.size > 50 * 1024 * 1024) return fail('File is too large.', 413);

  const ext = path.extname(file.name).slice(1).toLowerCase();
  if (!ALLOWED.has(ext)) return fail('This file type is not allowed.');

  const uploadDir = path.resolve(process.cwd(), '../frontend/public/uploads');
  await fs.mkdir(uploadDir, { recursive: true });

  const filename = `${crypto.randomBytes(16).toString('hex')}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, filename), buffer);

  return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
}
