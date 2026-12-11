import mongoose from 'mongoose';

const approvalSchema = new mongoose.Schema({
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  contractId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contract', required: true, index: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'changes_requested', 'cancelled'], default: 'pending', index: true },
  comment: { type: String, default: '', maxlength: 2000 },
  decidedAt: Date
}, { timestamps: true });

approvalSchema.index({ contractId: 1, assignedTo: 1 }, { unique: true });
export default mongoose.models.Approval || mongoose.model('Approval', approvalSchema);
