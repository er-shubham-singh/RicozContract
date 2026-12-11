import Notification from '../models/Notification.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';

export const listNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ userId: req.user._id, organizationId: req.user.organizationId?._id || req.user.organizationId }).sort({ createdAt: -1 }).limit(30).lean();
  res.json({ success: true, notifications });
});
export const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.user._id, organizationId: req.user.organizationId?._id || req.user.organizationId }, { readAt: new Date() }, { new: true });
  if (!notification) throw new ApiError(404, 'Notification not found.');
  res.json({ success: true, notification });
});
