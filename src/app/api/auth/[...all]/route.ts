import { NextRequest, NextResponse } from 'next/server';
import {
  connectToDatabase,
  User,
} from '@/lib/db';
import {
  verifyPassword,
  createSession,
  destroySession,
  getCurrentUser,
  logAuditEvent,
  verifyTotpToken,
} from '@/lib/auth';
import { loginSchema, mfaVerifySchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Handle Login
  if (pathname.endsWith('/login')) {
    try {
      const body = await req.json();
      const val = loginSchema.safeParse(body);
      if (!val.success) {
        return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 400 });
      }

      await connectToDatabase();

      // STRICT SECURITY: Only the configured Admin credentials in ENV are allowed to access /admin
      const envAdminEmail = (process.env.INITIAL_ADMIN_EMAIL || '').trim().toLowerCase();
      const envAdminPassword = process.env.INITIAL_ADMIN_PASSWORD || '';
      const inputEmail = val.data.email.trim().toLowerCase();
      const inputPassword = val.data.password;

      // 1. Verify against Environment variables
      if (!envAdminEmail || !envAdminPassword) {
        return NextResponse.json(
          { success: false, message: 'Admin authentication configuration missing in server environment' },
          { status: 500 }
        );
      }

      if (inputEmail !== envAdminEmail || inputPassword !== envAdminPassword) {
        await logAuditEvent({
          action: 'auth.login_failed',
          actorEmail: val.data.email,
          outcome: 'failure',
          metadata: { reason: 'Credentials do not match server admin configuration' },
        });
        return NextResponse.json({ success: false, message: 'Invalid admin credentials' }, { status: 401 });
      }

      // 2. Ensure admin account exists or is synced with ENV credentials in MongoDB
      let user = await User.findOne({ email: envAdminEmail });
      if (!user) {
        const { hashPassword } = await import('@/lib/auth');
        const passwordHash = await hashPassword(envAdminPassword);
        user = await User.create({
          name: process.env.INITIAL_ADMIN_NAME || 'VantaFrame Studio Director',
          email: envAdminEmail,
          passwordHash,
          role: 'owner',
          twoFactorEnabled: false,
          status: 'active',
        });
      } else if (user.status !== 'active') {
        return NextResponse.json({ success: false, message: 'Admin account has been deactivated' }, { status: 403 });
      } else {
        // Sync password hash if changed in .env
        const isHashCurrent = await verifyPassword(inputPassword, user.passwordHash);
        if (!isHashCurrent) {
          const { hashPassword } = await import('@/lib/auth');
          user.passwordHash = await hashPassword(envAdminPassword);
          await user.save();
        }
      }

      // Check if user requires MFA
      if (user.twoFactorEnabled) {
        // Create session with mfaVerified = false
        await createSession(user._id.toString(), false);
        return NextResponse.json({
          success: true,
          requireMfa: true,
          message: 'Two-factor authentication code required',
        });
      }

      // 2FA not enabled: direct login
      await createSession(user._id.toString(), true);
      user.lastLoginAt = new Date();
      await user.save();

      await logAuditEvent({
        action: 'auth.login_success',
        actorUserId: user._id.toString(),
        actorEmail: user.email,
        actorRole: user.role,
        outcome: 'success',
      });

      return NextResponse.json({
        success: true,
        requireMfa: false,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err: any) {
      console.error('Login error:', err);
      return NextResponse.json({ success: false, message: 'Login failed' }, { status: 500 });
    }
  }

  // Handle MFA Verification
  if (pathname.endsWith('/mfa-verify')) {
    try {
      const user = await getCurrentUser();
      if (!user) {
        return NextResponse.json({ success: false, message: 'Session expired or not found' }, { status: 401 });
      }

      const body = await req.json();
      const val = mfaVerifySchema.safeParse(body);
      if (!val.success) {
        return NextResponse.json({ success: false, message: 'Invalid verification code' }, { status: 400 });
      }

      await connectToDatabase();
      const dbUser = await User.findById(user.id);
      if (!dbUser || !dbUser.twoFactorSecret) {
        return NextResponse.json({ success: false, message: '2FA is not configured for this account' }, { status: 400 });
      }

      const isValid = verifyTotpToken(val.data.code, dbUser.twoFactorSecret);
      if (!isValid) {
        await logAuditEvent({
          action: 'auth.mfa_failed',
          actorUserId: user.id,
          actorEmail: user.email,
          outcome: 'failure',
        });
        return NextResponse.json({ success: false, message: 'Invalid 6-digit TOTP code' }, { status: 400 });
      }

      // Mark session as verified
      await createSession(user.id, true);

      await logAuditEvent({
        action: 'auth.mfa_success',
        actorUserId: user.id,
        actorEmail: user.email,
        outcome: 'success',
      });

      return NextResponse.json({ success: true, message: 'Two-factor authentication verified successfully' });
    } catch (err: any) {
      console.error('MFA verify error:', err);
      return NextResponse.json({ success: false, message: 'Verification failed' }, { status: 500 });
    }
  }

  // Handle Logout
  if (pathname.endsWith('/logout')) {
    const user = await getCurrentUser();
    if (user) {
      await logAuditEvent({
        action: 'auth.logout',
        actorUserId: user.id,
        actorEmail: user.email,
      });
    }
    await destroySession();
    return NextResponse.json({ success: true, message: 'Logged out successfully' });
  }

  return NextResponse.json({ success: false, message: 'Endpoint not found' }, { status: 404 });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, user: null });
  }

  return NextResponse.json({
    authenticated: true,
    user,
  });
}
