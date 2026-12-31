import { NextResponse } from 'next/server';
import { connectDB } from './mongodb';
import { createWithId } from './createWithId';
import { checkCatalog } from './validate';
import { Product, Download } from '@/models/Schemas';
import { currentAdmin, requireSuperAdmin, fail } from './auth';

const models = { products: Product, downloads: Download };
const nameFields = { products: 'name', downloads: 'title' };
const isLive = (item) => String(item.status || 'active').toLowerCase() === 'active';

function cleanDoc(doc) {
  const { _id, __v, ...rest } = doc;
  return rest;
}

export async function handleCatalogCollection(req, resource) {
  const Model = models[resource];
  if (!Model) return fail('Not found.', 404);
  await connectDB();

  if (req.method === 'GET') {
    const admin = await currentAdmin();
    const items = (await Model.find().sort({ id: 1 }).lean()).map(cleanDoc);
    return NextResponse.json(admin ? items : items.filter(isLive));
  }

  // Only super_admin can create new Products/Downloads
  const { error } = await requireSuperAdmin();
  if (error) return error;

  if (req.method === 'POST') {
    const body = await req.json().catch(() => null);
    if (!body) return fail('Invalid data.');
    const problem = checkCatalog(body);
    if (problem) return fail(problem);
    delete body.id; delete body._pendingImages; delete body._pendingDocuments; delete body._pendingFile;

    const nameField = nameFields[resource];
    const titleVal = String(body[nameField] || '').trim();
    if (!titleVal) return fail(`A ${nameField} is required.`);

    const slug = String(body.slug || titleVal).trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]+/g, '');
    if (!slug || /^\d+$/.test(slug)) return fail('The slug needs at least one English letter.');

    if (await Model.exists({ slug })) return fail('That slug is already used.', 409);

    const now = new Date().toISOString();
    const created = await createWithId(Model, { ...body, slug, createdAt: body.createdAt || now, updatedAt: now });
    return NextResponse.json(cleanDoc(created.toObject()), { status: 201 });
  }
  return fail('Method not allowed.', 405);
}

export async function handleCatalogItem(req, resource, key) {
  const Model = models[resource];
  if (!Model) return fail('Not found.', 404);
  await connectDB();

  const query = /^\d+$/.test(key) ? { id: Number(key) } : { slug: key };
  const existing = await Model.findOne(query).lean();
  if (!existing) return fail('Not found.', 404);

  if (req.method === 'GET') {
    const admin = await currentAdmin();
    if (!admin && !isLive(existing)) return fail('Not found.', 404);
    return NextResponse.json(cleanDoc(existing));
  }

  // Only super_admin can edit or delete Products/Downloads
  const { error } = await requireSuperAdmin();
  if (error) return error;

  if (req.method === 'DELETE') {
    await Model.deleteOne({ _id: existing._id });
    return NextResponse.json({ ok: true });
  }

  if (req.method === 'PUT') {
    const body = await req.json().catch(() => null);
    if (!body) return fail('Invalid data.');
    const problem = checkCatalog(body);
    if (problem) return fail(problem);
    delete body.id; delete body._id; delete body._pendingImages; delete body._pendingDocuments; delete body._pendingFile;

    const merged = { ...cleanDoc(existing), ...body };
    const nameField = nameFields[resource];
    const titleVal = String(merged[nameField] || '').trim();
    if (!titleVal) return fail(`A ${nameField} is required.`);

    const slug = String(merged.slug || titleVal).trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]+/g, '');
    if (!slug || /^\d+$/.test(slug)) return fail('The slug needs at least one English letter.');

    const clash = await Model.findOne({ slug, id: { $ne: existing.id } }).lean();
    if (clash) return fail('That slug is already used.', 409);

    merged.slug = slug;
    merged.updatedAt = new Date().toISOString();
    await Model.replaceOne({ _id: existing._id }, merged);
    return NextResponse.json(merged);
  }
  return fail('Method not allowed.', 405);
}
