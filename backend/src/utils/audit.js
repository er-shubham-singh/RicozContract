import AuditLog from '../models/AuditLog.js';

export async function writeAudit(req, action, entityType, entityId, details = {}) {
  try {
    await AuditLog.create({
      organizationId: req.user?.organizationId,
      actorId: req.user?._id,
      action,
      entityType,
      entityId,
      details,
      ipAddress: req.ip
    });
  } catch (error) {
    // Audit write failures are logged; callers must not silently assume a log was recorded.
    console.error('Audit log write failed:', error.message);
  }
}
