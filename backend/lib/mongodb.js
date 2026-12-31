import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

let cached = global.mongoose || (global.mongoose = { conn: null, promise: null, mongod: null });

async function autoSeed(db) {
  const adminCount = await db.collection('admins').countDocuments();
  if (adminCount === 0 && process.env.ADMIN_PASSWORD) {
    const email = (process.env.ADMIN_EMAIL || 'admin@sigmacore.in').toLowerCase();
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await db.collection('admins').insertOne({ email, password: hash });
  }

  const prodCount = await db.collection('products').countDocuments();
  if (prodCount === 0) {
    const seedDir = path.resolve(process.cwd(), './scripts/seed');
    if (fs.existsSync(path.join(seedDir, 'products.json'))) {
      const products = JSON.parse(fs.readFileSync(path.join(seedDir, 'products.json'), 'utf8'));
      const docs = products.map((p, idx) => ({
        ...p,
        id: p.id || idx + 1,
        slug: p.slug || String(p.name || 'product-' + (idx + 1)).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]+/g, ''),
        status: p.status || 'active',
      }));
      if (docs.length) await db.collection('products').insertMany(docs);
    }
    if (fs.existsSync(path.join(seedDir, 'technology.json'))) {
      const technology = JSON.parse(fs.readFileSync(path.join(seedDir, 'technology.json'), 'utf8'));
      await db.collection('contents').updateOne({ key: 'technology' }, { $set: { key: 'technology', data: technology } }, { upsert: true });
    }
  }
}

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) return cached.conn;

  if (!cached.promise) {
    cached.promise = (async () => {
      let uri = process.env.MONGODB_URI;
      const production = process.env.NODE_ENV === 'production';
      if (production && !uri) throw new Error('MONGODB_URI is not set.');
      // The temporary local database is for development only
      if (!production && (!uri || uri.includes('127.0.0.1') || uri.includes('localhost'))) {
        if (!cached.mongod) {
          const { MongoMemoryServer } = await import('mongodb-memory-server');
          const dbPath = path.resolve(process.cwd(), '.mongo-data');
          fs.mkdirSync(dbPath, { recursive: true });
          cached.mongod = await MongoMemoryServer.create({
            instance: { port: 27017, dbPath, storageEngine: 'wiredTiger' },
          });
        }
        uri = cached.mongod.getUri() + 'sigmacore';
      }
      const conn = await mongoose.connect(uri, { bufferCommands: false });
      await autoSeed(conn.connection.db);
      return conn;
    })();
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
