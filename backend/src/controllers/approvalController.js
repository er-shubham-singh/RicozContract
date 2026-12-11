import Approval from '../models/Approval.js';
import Contract from '../models/Contract.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { writeAudit } from '../utils/audit.js';

function orgId(req) { return req.user.organizationId?._id || req.user.organizationId; }
export const listApprovals = asyncHandler(async (req, res) => {
  const filter = { organizationId: orgId(req) };
  if (['approver', 'employee', 'external_party'].includes(req.user.role) || req.query.mine === 'true') filter.assignedTo = req.user._id;
  if (req.query.status) filter.status = req.query.status;
  const approvals = await Approval.find(filter).populate('contractId', 'contractNumber name counterparty contractValue currency status endDate').populate('assignedTo', 'name email').sort({ createdAt: -1 }).lean();
  res.json({ success: true, approvals });
});

export const decideApproval = asyncHandler(async (req, res) => {
  const { decision, comment = '' } = req.body;
  if (!['approved', 'rejected', 'changes_requested'].includes(decision)) throw new ApiError(400, 'Decision must be approved, rejected, or changes_requested.');
  const approval = await Approval.findOne({ _id: req.params.id, organizationId: orgId(req), ...(req.user.role === 'approver' ? { assignedTo: req.user._id } : {}) });
  if (!approval) throw new ApiError(404, 'Approval task not found.');
  if (approval.status !== 'pending') throw new ApiError(409, 'This approval task has already been decided.');
  approval.status = decision;
  approval.comment = String(comment).slice(0, 2000);
  approval.decidedAt = new Date();
  await approval.save();
  if (decision !== 'approved') {
    await Approval.updateMany({ contractId: approval.contractId, organizationId: orgId(req), _id: { $ne: approval._id }, status: 'pending' }, { status: 'cancelled', decidedAt: new Date(), comment: 'Closed because another reviewer requested changes or rejected the contract.' });
  }
  const contract = await Contract.findOne({ _id: approval.contractId, organizationId: orgId(req) });
  if (!contract) throw new ApiError(404, 'Related contract not found.');
  const allTasks = await Approval.find({ contractId: contract._id, organizationId: orgId(req) });
  if (decision === 'rejected') contract.status = 'rejected';
  else if (decision === 'changes_requested') contract.status = 'in_negotiation';
  else if (allTasks.every((task) => task.status === 'approved')) contract.status = 'approved';
  await contract.save();
  await writeAudit(req, `approval_${decision}`, 'Contract', contract._id, { approvalId: approval._id, comment: approval.comment });
  res.json({ success: true, approval, contract });
});
