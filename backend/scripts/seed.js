const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const envPath = path.resolve(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const [k, ...v] = line.split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  }
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;

  const seedDir = path.resolve(__dirname, '.././scripts/seed');
  const products = JSON.parse(fs.readFileSync(path.join(seedDir, 'products.json'), 'utf8'));
  const technology = JSON.parse(fs.readFileSync(path.join(seedDir, 'technology.json'), 'utf8'));

  await db.collection('products').deleteMany({});
  if (Array.isArray(products) && products.length) {
    const docs = products.map((p, idx) => ({
      ...p,
      id: p.id || idx + 1,
      slug: p.slug || String(p.name || ('product-' + (idx + 1))).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]+/g, ''),
      status: p.status || 'active',
    }));
    await db.collection('products').insertMany(docs);
    console.log('Seeded ' + docs.length + ' products.');
  }

  await db.collection('contents').updateOne(
    { key: 'technology' },
    { $set: { key: 'technology', data: technology } },
    { upsert: true }
  );
  console.log('Seeded technology content.');

  const email = (process.env.ADMIN_EMAIL || 'admin@sigmacore.in').toLowerCase();
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Sc-Pk9clRQIjre3dQ', 10);
  await db.collection('admins').updateOne(
    { email },
    { $set: { email, password: hash } },
    { upsert: true }
  );
  console.log('Admin ready: ' + email);

  await mongoose.disconnect();
}

run().catch((err) => { console.error(err); process.exit(1); });
