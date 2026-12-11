import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { writeAudit } from '../utils/audit.js';
import { z } from 'zod';
import { hashPassword } from '../services/authService.js';

export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ organizationId: req.user.organizationId?._id || req.user.organizationId }).select('name email role isActive lastLoginAt createdAt').sort({ name: 1 }).lean();
  res.json({ success: true, users });
});

export const createUser = asyncHandler(async (req, res) => {
  const data = z.object({ name: z.string().min(2).max(100), email: z.string().email(), password: z.string().min(10).max(128), role: z.enum(['employee', 'legal_manager', 'approver']) }).parse(req.body);
  const email = data.email.toLowerCase();
  if (await User.exists({ email })) throw new ApiError(409, 'An account with this email already exists.');
  const user = await User.create({ ...data, email, passwordHash: await hashPassword(data.password), organizationId: req.user.organizationId?._id || req.user.organizationId });
  await writeAudit(req, 'user_invited', 'User', user._id, { email, role: user.role });
  res.status(201).json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});
