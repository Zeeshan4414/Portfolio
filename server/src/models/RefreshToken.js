import mongoose from 'mongoose';
const refreshTokenSchema = new mongoose.Schema({
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true, index: true },
  familyId: { type: String, required: true, index: true },
  tokenHash: { type: String, required: true, unique: true, index: true },
  expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
  usedAt: Date,
  revokedAt: Date,
  replacedByHash: String,
  userAgent: String,
  ip: String,
}, { timestamps: true });
export const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
