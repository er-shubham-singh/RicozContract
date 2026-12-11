import { z } from 'zod';
import slugify from '../utils/slugify.js';
import User from '../models/User.js';
import Organization from '../models/Organization.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearAuthCookie, hashPassword, publicUser, roleHome, setAuthCookie, signAccessToken, verifyPassword } from '../services/authService.js';
import { writeAudit } from '../utils/audit.js';

const registerSchema = z.object({
  organizationName: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  password: z.string().min(10).max(128),
  phone: z.string().optional()
});
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

export const register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const email = data.email.toLowerCase();
  if (await User.findOne({ email })) throw new ApiError(409, 'An account with this email already exists.');
  const baseSlug = slugify(data.organizationName) || 'organization';
  let slug = baseSlug;
  let suffix = 1;
  while (await Organization.exists({ slug })) { suffix += 1; slug = `${baseSlug}-${suffix}`; }
  const organization = await Organization.create({ name: data.organizationName, slug });
  try {
    const user = await User.create({ name: data.name, email, passwordHash: await hashPassword(data.password), role: 'org_admin', organizationId: organization._id });
    user.organizationId = organization;
    const token = signAccessToken(user);
    setAuthCookie(res, token);
    await writeAudit({ user: { _id: user._id, organizationId: organization._id }, ip: req.ip }, 'organization_registered', 'Organization', organization._id, { organizationName: organization.name });
    return res.status(201).json({ success: true, user: publicUser(user), redirectTo: roleHome(user.role) });
  } catch (error) {
    await Organization.findByIdAndDelete(organization._id);
    throw error;
  }
});

export const login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await User.findOne({ email: data.email.toLowerCase() }).select('+passwordHash').populate('organizationId', 'name slug status');
  if (!user || !(await verifyPassword(data.password, user.passwordHash))) throw new ApiError(401, 'Email or password is incorrect.');
  if (!user.isActive) throw new ApiError(403, 'Your account is disabled. Contact your organization administrator.');
  user.lastLoginAt = new Date();
  await user.save();
  setAuthCookie(res, signAccessToken(user));
  await writeAudit({ user, ip: req.ip }, 'user_login', 'User', user._id);
  res.json({ success: true, user: publicUser(user), redirectTo: roleHome(user.role) });
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  if (req.user) await writeAudit(req, 'user_logout', 'User', req.user._id);
  res.json({ success: true, message: 'Signed out successfully.' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user), redirectTo: roleHome(req.user.role) });
});
