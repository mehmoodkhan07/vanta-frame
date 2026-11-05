import { connectToDatabase, SiteSettings } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { SettingsForm } from './SettingsForm';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  await requireAuth('settings:manage');
  await connectToDatabase();

  let settings = await SiteSettings.findById('global').lean();

  if (!settings) {
    settings = {
      brandName: 'VantaFrame Creative Studio',
      tagline: 'AI-Powered Advertising. Visual Content. Creative Growth.',
      contactEmail: 'hello@vantaframe.studio',
      phone: '+1 (555) 019-2834',
      locationLabel: 'Los Angeles • New York • Global',
      homepage: {
        heroTitle: 'High-Impact Visuals & AI Ads That Drive Explosive Brand Growth',
        heroSubtitle:
          'We craft cinematic commercials, hyper-converting AI advertisements, authority-building creator video edits, and luxury real estate property tours.',
      },
    } as any;
  }

  const current = (settings as any) || {};

  return (
    <div className="max-w-4xl space-y-8">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Site & Brand Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Configure agency brand identity, contact points, and homepage hero messaging
        </p>
      </div>

      <SettingsForm
        initialSettings={{
          brandName: current.brandName || '',
          tagline: current.tagline || '',
          contactEmail: current.contactEmail || '',
          phone: current.phone || '',
          locationLabel: current.locationLabel || '',
          heroTitle: current.homepage?.heroTitle || '',
          heroSubtitle: current.homepage?.heroSubtitle || '',
        }}
      />
    </div>
  );
}
