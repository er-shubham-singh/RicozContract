import cron from 'node-cron';
import Contract from '../models/Contract.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';

export function startRenewalJob() {
  // Runs every day at 08:00 server time. For real deployments, configure and document timezone.
  cron.schedule('0 8 * * *', async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const candidates = await Contract.find({ status: { $nin: ['expired', 'terminated', 'renewed'] }, $or: [{ renewalDate: { $exists: true, $ne: null } }, { endDate: { $exists: true, $ne: null } }] }).select('organizationId ownerId name contractNumber endDate renewalDate');
      for (const contract of candidates) {
        const date = contract.renewalDate || contract.endDate;
        const due = new Date(date);
        due.setHours(0, 0, 0, 0);
        const days = Math.round((due - today) / 86400000);
        if (![90, 60, 30, 7].includes(days)) continue;
        const exists = await Notification.exists({ userId: contract.ownerId, organizationId: contract.organizationId, link: `/contracts/${contract._id}`, message: { $regex: `${days} days` }, createdAt: { $gte: today } });
        if (exists) continue;
        const user = await User.findById(contract.ownerId).select('_id');
        if (!user) continue;
        await Notification.create({ organizationId: contract.organizationId, userId: user._id, title: 'Contract renewal reminder', message: `${contract.name} (${contract.contractNumber}) is due in ${days} days.`, type: days <= 7 ? 'warning' : 'info', link: `/contracts/${contract._id}` });
      }
    } catch (error) {
      console.error('Renewal reminder job failed:', error.message);
    }
  });
}
