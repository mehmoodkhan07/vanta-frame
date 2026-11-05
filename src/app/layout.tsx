import type { Metadata } from 'next';
import { SiteChrome } from '@/components/site/SiteChrome';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'VantaFrame Creative Studio — AI Advertising & Video Production Agency',
  description:
    'VantaFrame is an elite creative studio crafting cinematic commercials, generative AI advertisements, creator authority edits, and luxury real estate films.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'VantaFrame Creative Studio',
    description: 'AI-Powered Advertising. Visual Content. Creative Growth.',
    siteName: 'VantaFrame Creative Studio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-[#0B1020] text-slate-100 antialiased selection:bg-[#5878FF]/30 selection:text-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
