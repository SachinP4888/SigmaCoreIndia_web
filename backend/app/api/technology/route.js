import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Content } from '@/models/Schemas';
import { currentAdmin, fail } from '@/lib/auth';

export async function GET() {
  await connectDB();
  const doc = await Content.findOne({ key: 'technology' }).lean();
  return NextResponse.json(doc?.data || []);
}

export async function PUT(req) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);
  await connectDB();
  const body = await req.json().catch(() => null);
  if (!body) return fail('Invalid data.');
  const doc = await Content.findOne({ key: 'technology' }).lean();
  const merged = Array.isArray(body) ? body : { ...(doc?.data || {}), ...body };
  await Content.updateOne({ key: 'technology' }, { $set: { data: merged } }, { upsert: true });
  return NextResponse.json(merged);
}
