'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { ChatWidget } from '@/components/site/ChatWidget';
import { LeadCaptureModal } from '@/components/site/LeadCaptureModal';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Header />
      <main className="flex-grow pt-20 w-full overflow-x-hidden">{children}</main>
      <Footer />
      <ChatWidget />
      <LeadCaptureModal />
    </div>
  );
}

