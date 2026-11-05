import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-7xl font-black text-[#5878FF] tracking-tighter">404</div>
        <h1 className="text-2xl font-bold text-white">Project or Scene Not Found</h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          The requested page or portfolio asset does not exist, or has been archived by the studio production team.
        </p>
        <div className="pt-4 flex justify-center space-x-4">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-[#5878FF] hover:opacity-90 transition-opacity"
          >
            Return to Homepage
          </Link>
          <Link
            href="/work"
            className="px-6 py-2.5 rounded-full text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
