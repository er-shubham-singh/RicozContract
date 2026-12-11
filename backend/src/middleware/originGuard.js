import { ApiError } from '../utils/apiError.js';

const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS']);
export function originGuard(req, res, next) {
  if (safeMethods.has(req.method)) return next();
  const origin = req.get('origin');
  const allowed = (process.env.FRONTEND_URL || 'http://localhost:3000').split(',').map((item) => item.trim());
  if (origin && !allowed.includes(origin)) return next(new ApiError(403, 'Request origin is not allowed.'));
  next();
}
