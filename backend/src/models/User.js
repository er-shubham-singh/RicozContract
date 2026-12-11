import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['super_admin', 'org_admin', 'employee', 'legal_manager', 'approver', 'external_party'], default: 'org_admin' },
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: function () { return this.role !== 'super_admin'; } },
  isActive: { type: Boolean, default: true },
  themePreference: { type: String, enum: ['light', 'dark', 'system'], default: 'system' },
  lastLoginAt: Date
}, { timestamps: true });

userSchema.index({ organizationId: 1, role: 1 });
export default mongoose.models.User || mongoose.model('User', userSchema);
