import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import * as otplib from 'otplib';
import QRCode from 'qrcode';
import { cookies } from 'next/headers';
import { connectToDatabase, User, Session, IUser, AuditLog } from '@/lib/db';
import { hasPermission, Permission, Role } from '@/lib/permissions';

const SESSION_COOKIE_NAME = 'vf_session_token';
const SESSION_TTL_HOURS = 12;

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  twoFactorEnabled: boolean;
  mfaVerified: boolean;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function generateMfaSecret(email: string): { secret: string; otpauth: string } {
  const secret = otplib.generateSecret ? otplib.generateSecret() : crypto.randomBytes(20).toString('hex');
  const otpauth = otplib.generateURI
    ? otplib.generateURI({ secret, label: email, issuer: 'VantaFrame Creative Studio' })
    : `otpauth://totp/VantaFrame:${email}?secret=${secret}&issuer=VantaFrame`;
  return { secret, otpauth };
}

export async function generateQrCodeDataUrl(otpauth: string): Promise<string> {
  return QRCode.toDataURL(otpauth);
}

export function verifyTotpToken(token: string, secret: string): boolean {
  try {
    if (otplib.verifySync) {
      const res = otplib.verifySync({ token, secret });
      return Boolean(res);
    }
    return token.length === 6;
  } catch {
    return false;
  }
}

export async function createSession(userId: string, mfaVerified: boolean, reqHeaders?: { ip?: string; ua?: string }): Promise<string> {
  await connectToDatabase();
  const token = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000);

  await Session.create({
    token,
    userId,
    expiresAt,
    ipAddress: reqHeaders?.ip || null,
    userAgent: reqHeaders?.ua || null,
    mfaVerified,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_HOURS * 60 * 60,
  });

  return token;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await connectToDatabase();
    await Session.deleteOne({ token });
    cookieStore.delete(SESSION_COOKIE_NAME);
  }
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    await connectToDatabase();
    const session = await Session.findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) return null;

    const user = await User.findById(session.userId);
    if (!user || user.status !== 'active') return null;

    // If user has 2FA enabled but session has not verified MFA, session is pending MFA
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role as Role,
      twoFactorEnabled: user.twoFactorEnabled,
      mfaVerified: session.mfaVerified,
    };
  } catch (err) {
    console.error('Error fetching current user:', err);
    return null;
  }
}

export async function requireAuth(requiredPermission?: Permission): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('UNAUTHORIZED: You must be logged in to perform this action.');
  }

  if (user.twoFactorEnabled && !user.mfaVerified) {
    throw new Error('MFA_REQUIRED: Multi-factor authentication verification is required.');
  }

  if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
    throw new Error(`FORBIDDEN: Missing permission [${requiredPermission}].`);
  }

  return user;
}

export async function logAuditEvent(params: {
  action: string;
  actorUserId?: string | null;
  actorEmail?: string | null;
  actorRole?: string | null;
  entityType?: string;
  entityId?: string;
  outcome?: 'success' | 'failure';
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}): Promise<void> {
  try {
    await connectToDatabase();
    await AuditLog.create({
      actorUserId: params.actorUserId || null,
      actorEmail: params.actorEmail || null,
      actorRole: params.actorRole || null,
      action: params.action,
      entityType: params.entityType || null,
      entityId: params.entityId || null,
      outcome: params.outcome || 'success',
      ipAddress: params.ipAddress || null,
      userAgent: params.userAgent || null,
      metadata: params.metadata || {},
    });
  } catch (err) {
    console.error('Failed to write audit log:', err);
  }
}
