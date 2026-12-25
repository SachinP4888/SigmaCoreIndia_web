import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  slug: { type: String, unique: true, required: true },
}, { strict: false });

const DownloadSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  slug: { type: String, unique: true, required: true },
}, { strict: false });

const EnquirySchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: { type: String, default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

const ContentSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  data: { type: mongoose.Schema.Types.Mixed, default: {} },
});

const AdminSchema = new mongoose.Schema({
  name: { type: String, default: 'Admin' },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['super_admin', 'admin'], default: 'admin' },
  createdAt: { type: Date, default: Date.now },
});

const SessionSchema = new mongoose.Schema({
  tokenHash: { type: String, unique: true, required: true },
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});

const ResetTokenSchema = new mongoose.Schema({
  tokenHash: { type: String, unique: true, required: true },
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});

export const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const Download = mongoose.models.Download || mongoose.model('Download', DownloadSchema);
export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
export const Content = mongoose.models.Content || mongoose.model('Content', ContentSchema);
export const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
export const Session = mongoose.models.Session || mongoose.model('Session', SessionSchema);
export const ResetToken = mongoose.models.ResetToken || mongoose.model('ResetToken', ResetTokenSchema);

export async function nextId(Model) {
  const last = await Model.findOne().sort({ id: -1 }).select('id').lean();
  return (last?.id || 0) + 1;
}
