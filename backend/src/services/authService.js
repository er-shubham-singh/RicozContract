import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export function signAccessToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h', issuer: 'ricozcontract-api', audience: 'ricozcontract-web' });
}

export function setAuthCookie(res, token) {
  res.cookie(process.env.COOKIE_NAME || 'rc_access', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 8 * 60 * 60 * 1000,
    ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {})
  });
}

export function clearAuthCookie(res) {
  res.clearCookie(process.env.COOKIE_NAME || 'rc_access', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {})
  });
}

export async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    themePreference: user.themePreference,
    organization: user.organizationId ? { id: user.organizationId._id, name: user.organizationId.name, slug: user.organizationId.slug } : null
  };
}

export function roleHome(role) {
  if (role === 'super_admin') return '/dashboard';
  if (role === 'approver') return '/approvals';
  if (role === 'external_party') return '/dashboard';
  return '/dashboard';
}
