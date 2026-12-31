import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { limited } from '@/lib/rateLimit';
import { Admin, Session, ResetToken } from '@/models/Schemas';
import { COOKIE_NAME, currentAdmin, createSessionResponse, ensureDefaultAdmin, fail } from '@/lib/auth';

export async function GET(req, { params }) {
  const { action } = await params;
  if (action === 'me') {
    const admin = await currentAdmin();
    if (!admin) return fail('Please sign in.', 401);
    return NextResponse.json({ email: admin.email, name: admin.name || 'Admin', role: admin.role || 'super_admin' });
  }
  return fail('Not found.', 404);
}

export async function POST(req, { params }) {
  const { action } = await params;
  await ensureDefaultAdmin();

  if (action === 'login') {
    if (limited(req, 'login', 10)) return fail('Too many attempts. Try again in 15 minutes.', 429);
    const body = await req.json().catch(() => null);
    if (!body) return fail('Invalid data.');
const email = String(body.email || '').trim().toLowerCase();
const password = String(body.password || '');
const admin = await Admin.findOne({ email });
if (!admin || !(await bcrypt.compare(password, admin.password))) {
return fail('Wrong email or password.', 401);
}
const role = admin.role || 'super_admin';
return createSessionResponse(admin._id, { email: admin.email, name: admin.name || 'Admin', role });
}
if (action === 'logout') {
const cookieStore = await cookies();
const token = cookieStore.get(COOKIE_NAME)?.value;
if (token) {
const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
await Session.deleteOne({ tokenHash });
}
const res = NextResponse.json({ ok: true });
res.cookies.set(COOKIE_NAME, '', { path: '/', expires: new Date(0) });
return res;
}
if (action === 'password') {
const admin = await currentAdmin();
if (!admin) return fail('Please sign in.', 401);
const body = await req.json().catch(() => null);
if (!body || !(await bcrypt.compare(String(body.current || ''), admin.password))) {
return fail('The current password is wrong.');
}
const nextPass = String(body.password || '').trim();
if (nextPass.length < 8) return fail('Use at least 8 characters.');
const hash = await bcrypt.hash(nextPass, 10);
await Admin.updateOne({ _id: admin._id }, { $set: { password: hash } });
await Session.deleteMany({ adminId: admin._id });
return createSessionResponse(admin._id, { ok: true });
}
if (action === 'forgot') {
if (limited(req, 'forgot', 5)) return fail('Too many attempts. Try again in 15 minutes.', 429);
const body = await req.json().catch(() => null);
const email = String(body?.email || '').trim().toLowerCase();
const admin = await Admin.findOne({ email });
if (admin) {
const rawToken = crypto.randomBytes(24).toString('hex');
const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
await ResetToken.deleteMany({ adminId: admin._id });
await ResetToken.create({ tokenHash, adminId: admin._id, expiresAt });
// The code is only written to the server log. It is never sent to the browser.
console.log("\n[PASSWORD RESET] Email: " + email + " | Token: " + rawToken + "\n");
}
// Same answer either way, so nobody can find out which emails are admins
return NextResponse.json({ ok: true, message: 'If this is an admin email, a reset code was created. Get it from the server log.' });
}
if (action === 'reset') {
const body = await req.json().catch(() => null);
const token = String(body?.token || '').trim();
const newPassword = String(body?.password || '').trim();
if (!token || newPassword.length < 8) return fail('Valid token and 8+ character password required.');
const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
const record = await ResetToken.findOne({ tokenHash, expiresAt: { $gt: new Date() } });
if (!record) return fail('Invalid or expired reset token.', 400);
const hash = await bcrypt.hash(newPassword, 10);
await Admin.updateOne({ _id: record.adminId }, { $set: { password: hash } });
await ResetToken.deleteMany({ adminId: record.adminId });
await Session.deleteMany({ adminId: record.adminId });
return NextResponse.json({ ok: true, message: 'Password updated! You can now sign in.' });
}
return fail('Not found.', 404);
}
