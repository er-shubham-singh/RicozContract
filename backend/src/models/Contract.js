import mongoose from 'mongoose';

const contractSchema = new mongoose.Schema({
  contractNumber: { type: String, required: true },
  name: { type: String, required: true, trim: true, maxlength: 180 },
  type: { type: String, default: 'General Agreement', trim: true },
  description: { type: String, default: '', maxlength: 5000 },
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  counterparty: { type: String, required: true, trim: true, maxlength: 180 },
  contractValue: { type: Number, default: 0, min: 0 },
  currency: { type: String, default: 'INR', uppercase: true, maxlength: 3 },
  startDate: Date,
  endDate: Date,
  renewalDate: Date,
  department: { type: String, default: 'General' },
  priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  status: { type: String, enum: ['draft', 'in_negotiation', 'pending_approval', 'approved', 'awaiting_signature', 'executed', 'active', 'expired', 'terminated', 'renewed', 'rejected'], default: 'draft', index: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  attachments: [{ originalName: String, fileName: String, mimeType: String, size: Number, path: String, uploadedAt: { type: Date, default: Date.now } }],
  submittedAt: Date,
  executedAt: Date
}, { timestamps: true });

contractSchema.index({ organizationId: 1, contractNumber: 1 }, { unique: true });
contractSchema.index({ organizationId: 1, status: 1, endDate: 1 });
contractSchema.index({ organizationId: 1, name: 'text', counterparty: 'text', contractNumber: 'text' });
export default mongoose.models.Contract || mongoose.model('Contract', contractSchema);
