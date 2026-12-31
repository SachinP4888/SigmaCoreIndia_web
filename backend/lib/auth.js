import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { connectDB } from './mongodb';
import { Admin, Session } from '@/models/Schemas';

export const COOKIE_NAME = 'sc_session';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

export function fail(message, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function ensureDefaultAdmin() {
  await connectDB();
  const count = await Admin.countDocuments();
  if (count === 0) {
    if (!process.env.ADMIN_PASSWORD) {
      console.warn('No admin created: set ADMIN_EMAIL and ADMIN_PASSWORD.');
      return;
    }
    const email = (process.env.ADMIN_EMAIL || 'admin@sigmacore.in').toLowerCase();
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({ name: 'Super Admin', email, password: hash, role: 'super_admin' });
  } else {
    // Ensure at least one super_admin exists
    const hasSuper = await Admin.exists({ role: 'super_admin' });
    if (!hasSuper) {
      const first = await Admin.findOne().sort({ _id: 1 });
      if (first) await Admin.updateOne({ _id: first._id }, { $set: { role: 'super_admin' } });
    }
  }
}

export async function currentAdmin() {
  await ensureDefaultAdmin();
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const session = await Session.findOne({ tokenHash, expiresAt: { $gt: new Date() } }).lean();
  if (!session) return null;

  const admin = await Admin.findById(session.adminId).lean();
  if (!admin) return null;
  return { ...admin, role: admin.role || 'super_admin' };
}

export async function requireSuperAdmin() {
  const admin = await currentAdmin();
  if (!admin) return { error: fail('Please sign in.', 401) };
  if (admin.role !== 'super_admin') {
    return { error: fail('Restricted: Only Super Admins can modify or delete this item.', 403) };
  }
  return { admin };
}

export async function createSessionResponse(adminId, payload) {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const expiresAt = new Date(Date.now() + SESSION_MS);

  await Session.create({ tokenHash, adminId, expiresAt });

  const res = NextResponse.json(payload);
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
    expires: expiresAt,
    secure: process.env.NODE_ENV === 'production',
  });
  return res;
}
