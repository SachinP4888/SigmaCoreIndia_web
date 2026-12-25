import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Admin, Session } from '@/models/Schemas';
import { requireSuperAdmin, fail } from '@/lib/auth';
export async function GET() {
const { error } = await requireSuperAdmin();
if (error) return error;
await connectDB();
const admins = await Admin.find().sort({ createdAt: 1 }).lean();
return NextResponse.json(
admins.map((a) => ({
id: String(a._id),
name: a.name || 'Admin',
email: a.email,
role: a.role || 'admin',
createdAt: a.createdAt,
}))
);
}
export async function POST(req) {
const { error } = await requireSuperAdmin();
if (error) return error;
await connectDB();
const body = await req.json().catch(() => null);
if (!body) return fail('Invalid data.');
const name = String(body.name || 'Admin').trim().slice(0, 80);
const email = String(body.email || '').trim().toLowerCase();
const password = String(body.password || '').trim();
const role = body.role === 'super_admin' ? 'super_admin' : 'admin';
if (!/^[^\s@]+@[^\s@]+.[^\s@]+$/.test(email)) return fail('Please enter a valid email.');
if (password.length < 8) return fail('Password must be at least 8 characters.');
if (await Admin.exists({ email })) return fail('An admin with this email already exists.', 409);
const hash = await bcrypt.hash(password, 10);
const created = await Admin.create({ name, email, password: hash, role });
return NextResponse.json(
{ id: String(created._id), name: created.name, email: created.email, role: created.role },
{ status: 201 }
);
}
export async function DELETE(req) {
const { admin: me, error } = await requireSuperAdmin();
if (error) return error;
await connectDB();
const { searchParams } = new URL(req.url);
const id = searchParams.get('id');
if (!id) return fail('Admin ID required.');
if (String(me._id) === id) return fail('You cannot delete your own account.');
await Admin.deleteOne({ _id: id });
await Session.deleteMany({ adminId: id });
return NextResponse.json({ ok: true });
}
