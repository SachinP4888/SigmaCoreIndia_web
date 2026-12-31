// Saves your data to backend/backups/<date>/. Run: npm run backup
// The files contain customer details and password hashes, so keep them private.
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const envPath = path.resolve(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const [k, ...v] = line.split('=');
    if (k && v.length && !process.env[k.trim()]) process.env[k.trim()] = v.join('=').trim();
  }
}

async function run() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set.');
  await mongoose.connect(process.env.MONGODB_URI);
  const dir = path.resolve(__dirname, '../backups', new Date().toISOString().replace(/[:.]/g, '-'));
  fs.mkdirSync(dir, { recursive: true });
  for (const name of ['products', 'downloads', 'enquiries', 'contents', 'admins']) {
    const rows = await mongoose.connection.db.collection(name).find().toArray();
    fs.writeFileSync(path.join(dir, name + '.json'), mongoose.mongo.BSON.EJSON.stringify(rows, null, 2));
    console.log(name + ': ' + rows.length);
  }
  console.log('Saved to ' + dir);
  await mongoose.disconnect();
}

run().catch((err) => { console.error(err.message); process.exit(1); });
