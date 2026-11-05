'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [requireMfa, setRequireMfa] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || 'Authentication failed');
        setLoading(false);
        return;
      }

      if (data.requireMfa) {
        setRequireMfa(true);
        setLoading(false);
        return;
      }

      // Login successful without MFA
      router.push('/admin/dashboard');
      router.refresh();
    } catch {
      setError('Network communication error during authentication');
      setLoading(false);
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/mfa-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: totpCode }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || 'MFA code verification failed');
        setLoading(false);
        return;
      }

      router.push('/admin/dashboard');
      router.refresh();
    } catch {
      setError('Network communication error during MFA verification');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070A14] flex items-center justify-center p-4">
      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-[#5878FF]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md bg-[#101728] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
        {/* Brand */}
        <div className="text-center space-y-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#5878FF] to-[#35C7D5] flex items-center justify-center p-0.5 mx-auto">
            <div className="w-full h-full bg-[#0B1020] rounded-[14px] flex items-center justify-center">
              <span className="text-white font-extrabold text-xl">VF</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Studio CMS Portal</h1>
          <p className="text-xs text-slate-400">
            Authorized administrative staff and creative directors only
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center space-x-3 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!requireMfa ? (
          <form onSubmit={handleCredentialsSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090D1A] border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-[#5878FF] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090D1A] border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-[#5878FF] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-xs font-semibold text-white bg-[#5878FF] hover:bg-[#4F46E5] flex items-center justify-center space-x-2 shadow-lg shadow-[#5878FF]/25 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Session...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleMfaSubmit} className="space-y-5">
            <div className="p-4 rounded-xl bg-[#5878FF]/10 border border-[#5878FF]/20 text-xs text-slate-300 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-[#5878FF] shrink-0" />
              <span>Enter the 6-digit verification code from your authenticator app (Google Authenticator, 1Password, or Authy).</span>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                6-Digit Authenticator Code
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full px-4 py-3 rounded-xl bg-[#090D1A] border border-white/10 text-white text-center tracking-widest text-lg font-mono focus:outline-none focus:border-[#5878FF] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading || totpCode.length !== 6}
              className="w-full py-3.5 rounded-xl text-xs font-semibold text-white bg-[#5878FF] hover:bg-[#4F46E5] flex items-center justify-center space-x-2 shadow-lg shadow-[#5878FF]/25 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Validating Code...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm Two-Factor Authentication</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setRequireMfa(false)}
              className="w-full text-center text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Back to Password
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-slate-500">
            Secure admin portal &bull; Access restricted to credentials configured in server environment variables.
          </p>
        </div>
      </div>
    </div>
  );
}
