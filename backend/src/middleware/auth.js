import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  const cookieName = process.env.COOKIE_NAME || 'rc_access';
  const token = req.cookies?.[cookieName] || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) throw new ApiError(401, 'Please sign in to continue.');
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'ricozcontract-api', audience: 'ricozcontract-web' });
  } catch {
    throw new ApiError(401, 'Your session is invalid or expired. Please sign in again.');
  }
  const user = await User.findById(payload.sub).populate('organizationId', 'name slug status');
  if (!user || !user.isActive) throw new ApiError(401, 'This account is unavailable.');
  if (['super_admin', 'external_party'].includes(user.role)) throw new ApiError(403, 'This account type is not enabled in the current workspace MVP.');
  if (!user.organizationId) throw new ApiError(403, 'This user is not assigned to an organization.');
  if (user.organizationId && user.organizationId.status !== 'active') throw new ApiError(403, 'This organization is suspended.');
  req.user = user;
  next();
});

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return next(new ApiError(403, 'You do not have permission to perform this action.'));
    next();
  };
}
