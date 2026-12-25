import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Content } from '@/models/Schemas';
import { currentAdmin, fail } from '@/lib/auth';

export async function GET() {
  await connectDB();
  const doc = await Content.findOne({ key: 'settings' }).lean();
  return NextResponse.json(doc?.data || {});
}

export async function PUT(req) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);
  await connectDB();
  const body = await req.json().catch(() => null);
  if (!body) return fail('Invalid data.');

  const fields = ['phone', 'whatsapp', 'email', 'address', 'workingHours', 'facebook', 'instagram', 'linkedin', 'youtube'];
  const data = {};
  for (const f of fields) data[f] = String(body[f] || '').trim().slice(0, 300);
  for (const f of ['facebook', 'instagram', 'linkedin', 'youtube']) {
    if (data[f] && !data[f].startsWith('https://')) return fail('Social links must start with https://');
  }
  await Content.updateOne({ key: 'settings' }, { $set: { data } }, { upsert: true });
  return NextResponse.json(data);
}
