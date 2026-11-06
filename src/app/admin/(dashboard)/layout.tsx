import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminRefreshButton } from '@/components/admin/AdminRefreshButton';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/admin/login');
  }

  // If user has 2FA enabled but hasn't completed TOTP challenge
  if (user.twoFactorEnabled && !user.mfaVerified) {
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-[#070A14] flex flex-col lg:flex-row text-slate-100 overflow-x-hidden">
      <AdminSidebar
        user={{
          name: user.name,
          email: user.email,
          role: user.role,
        }}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-10 pt-16 lg:pt-6 overflow-y-auto max-h-screen w-full max-w-full overflow-x-hidden relative">
        {/* Top persistent control bar with Refresh button */}
        <div className="flex items-center justify-end mb-4 sm:mb-6">
          <AdminRefreshButton />
        </div>
        {children}
      </main>
    </div>
  );
}
