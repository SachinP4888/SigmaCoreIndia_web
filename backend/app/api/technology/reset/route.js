import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Content } from '@/models/Schemas';
import { requireSuperAdmin, fail } from '@/lib/auth';
import defaults from '@/scripts/seed/technology.json';

export async function POST() {
  const { error } = await requireSuperAdmin();
  if (error) return error;
  await connectDB();
  await Content.updateOne({ key: 'technology' }, { $set: { data: defaults } }, { upsert: true });
  return NextResponse.json(defaults);
}
