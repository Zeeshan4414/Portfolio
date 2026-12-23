import mongoose from 'mongoose';
const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin'], default: 'admin' },
  tokenVersion: { type: Number, default: 0 },
}, { timestamps: true });
export const Admin = mongoose.model('Admin', adminSchema);
