import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Enquiry } from '@/models/Schemas';
import { currentAdmin, requireSuperAdmin, fail } from '@/lib/auth';

export async function PATCH(req, { params }) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);
  await connectDB();
  const { key } = await params;
  const body = await req.json().catch(() => null);
  const status = String(body?.status || '').trim();
  if (!['new', 'pending', 'replied'].includes(status)) return fail('Unknown status.');
  await Enquiry.updateOne({ id: Number(key) }, { $set: { status } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req, { params }) {
  const { error } = await requireSuperAdmin();
  if (error) return error;
  await connectDB();
  const { key } = await params;
  await Enquiry.deleteOne({ id: Number(key) });
  return NextResponse.json({ ok: true });
}
