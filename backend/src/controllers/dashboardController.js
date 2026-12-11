import Contract from '../models/Contract.js';
import Approval from '../models/Approval.js';
import AuditLog from '../models/AuditLog.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const orgId = req.user.organizationId?._id || req.user.organizationId;
  if (!orgId) return res.json({ success: true, stats: {}, pipeline: [], recentActivity: [] });
  const now = new Date();
  const thirtyDays = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const sixtyDays = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);
  const [totalContracts, activeContracts, pendingApprovals, expiringSoon, renewalsDue, statusRows, recentActivity] = await Promise.all([
    Contract.countDocuments({ organizationId: orgId }),
    Contract.countDocuments({ organizationId: orgId, status: { $in: ['active', 'executed'] } }),
    Approval.countDocuments({ organizationId: orgId, status: 'pending', ...(req.user.role === 'approver' ? { assignedTo: req.user._id } : {}) }),
    Contract.countDocuments({ organizationId: orgId, endDate: { $gte: now, $lte: thirtyDays }, status: { $nin: ['expired', 'terminated', 'renewed'] } }),
    Contract.countDocuments({ organizationId: orgId, renewalDate: { $gte: now, $lte: sixtyDays } }),
    Contract.aggregate([{ $match: { organizationId: orgId } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
    AuditLog.find({ organizationId: orgId }).sort({ createdAt: -1 }).limit(7).populate('actorId', 'name').lean()
  ]);
  const pipeline = ['draft', 'in_negotiation', 'pending_approval', 'approved', 'executed'].map((status) => ({ status, count: statusRows.find((row) => row._id === status)?.count || 0 }));
  res.json({
    success: true,
    stats: { totalContracts, activeContracts, pendingApprovals, expiringSoon, renewalsDue },
    pipeline,
    statusDistribution: statusRows.map((row) => ({ status: row._id, count: row.count })),
    recentActivity: recentActivity.map((item) => ({ id: item._id, action: item.action, entityType: item.entityType, createdAt: item.createdAt, actor: item.actorId?.name || 'System' }))
  });
});
