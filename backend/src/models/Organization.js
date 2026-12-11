import mongoose from 'mongoose';

const organizationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  plan: { type: String, enum: ['starter', 'professional', 'enterprise'], default: 'starter' },
  status: { type: String, enum: ['active', 'suspended'], default: 'active' },
  settings: {
    defaultTheme: { type: String, enum: ['light', 'dark', 'system'], default: 'light' },
    renewalReminderDays: { type: [Number], default: [90, 60, 30, 7] }
  }
}, { timestamps: true });

export default mongoose.models.Organization || mongoose.model('Organization', organizationSchema);
