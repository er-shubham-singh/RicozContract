import Contract from '../models/Contract.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listRenewals = asyncHandler(async (req, res) => {
  const now = new Date();
  const horizon = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000);
  const orgId = req.user.organizationId?._id || req.user.organizationId;
  const filter = {
    organizationId: orgId,
    $or: [
      { renewalDate: { $gte: now, $lte: horizon } },
      { endDate: { $gte: now, $lte: horizon } }
    ],
    status: { $nin: ['expired', 'terminated', 'renewed'] }
  };
  if (req.user.role === 'approver') {
    const Approval = (await import('../models/Approval.js')).default;
    filter._id = { $in: await Approval.distinct('contractId', { organizationId: orgId, assignedTo: req.user._id }) };
  }
  const contracts = await Contract.find(filter).select('contractNumber name counterparty status endDate renewalDate contractValue currency').sort({ renewalDate: 1, endDate: 1 }).lean();
  res.json({ success: true, renewals: contracts });
});
