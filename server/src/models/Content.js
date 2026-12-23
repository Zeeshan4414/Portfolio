import mongoose from 'mongoose';
export const CONTENT_SECTIONS = ['hero', 'personal', 'projects', 'skills', 'experience', 'services'];
const contentSchema = new mongoose.Schema({
  section: { type: String, required: true, unique: true, enum: CONTENT_SECTIONS, index: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  version: { type: Number, default: 1 },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
}, { timestamps: true, minimize: false });
export const Content = mongoose.model('Content', contentSchema);
