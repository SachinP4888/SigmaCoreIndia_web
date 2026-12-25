import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Enquiry, nextId } from '@/models/Schemas';
import { currentAdmin, fail } from '@/lib/auth';

export async function POST(req) {
  await connectDB();
  const body = await req.json().catch(() => null);
  if (!body) return fail('Invalid data.');
  if (String(body.website || '').trim() !== '') return NextResponse.json({ ok: true }, { status: 201 });

  const name = String(body.name || '').trim().slice(0, 100);
  const email = String(body.email || '').trim().slice(0, 150);
  const phone = String(body.phone || '').trim().slice(0, 30);
  const subject = String(body.subject || '').trim().slice(0, 150);
  const message = String(body.message || '').trim().slice(0, 3000);

  if (!name || !message) return fail('Please enter your name and message.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email.');

  const id = await nextId(Enquiry);
  await Enquiry.create({ id, name, email, phone, subject, message, status: 'new' });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);
  const rows = await Enquiry.find().sort({ id: -1 }).select('-_id -__v').lean();
  return NextResponse.json(rows);
}
