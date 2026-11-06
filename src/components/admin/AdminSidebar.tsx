'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  Film,
  Layers,
  Inbox,
  Sparkles,
  MessageSquareQuote,
  Settings,
  ShieldAlert,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface AdminSidebarProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const navItems = [
    { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Portfolio CMS', href: '/admin/work', icon: FolderKanban },
    { label: 'Media Library', href: '/admin/media', icon: Film },
    { label: 'Services', href: '/admin/services', icon: Layers },
    { label: 'Client Inquiries', href: '/admin/leads', icon: Inbox },
    { label: 'Modal Leads', href: '/admin/modal-leads', icon: Sparkles },
    { label: 'AI Conversations', href: '/admin/conversations', icon: MessageSquareQuote },
    { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
    { label: 'Site Settings', href: '/admin/settings', icon: Settings },
    { label: 'Audit Logs', href: '/admin/audit', icon: ShieldAlert },
  ];

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header */}
        <div className={`p-4 sm:p-5 border-b border-white/10 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!isCollapsed && (
            <Link href="/admin/dashboard" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5878FF] to-[#35C7D5] flex items-center justify-center p-0.5">
                <div className="w-full h-full bg-[#0B1020] rounded-[6px] flex items-center justify-center">
                  <span className="text-white font-extrabold text-xs">VF</span>
                </div>
              </div>
              <div>
                <div className="text-sm font-bold text-white tracking-tight">VantaFrame</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                  Studio CMS
                </div>
              </div>
            </Link>
          )}

          {isCollapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5878FF] to-[#35C7D5] flex items-center justify-center p-0.5">
              <div className="w-full h-full bg-[#0B1020] rounded-[6px] flex items-center justify-center">
                <span className="text-white font-extrabold text-xs">VF</span>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-1">
            {!isCollapsed && (
              <Link
                href="/"
                target="_blank"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                title="Open Live Public Site"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Desktop Minimize Toggle Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isCollapsed ? 'Expand sidebar' : 'Minimize sidebar'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#5878FF] text-white shadow-md shadow-[#5878FF]/25'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                } ${isCollapsed ? 'justify-center px-2' : ''}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User profile & Logout */}
      <div className="p-3 border-t border-white/10 bg-[#070B16]">
        {!isCollapsed && (
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{user.name}</div>
              <div className="text-[11px] text-slate-500 capitalize">{user.role} role</div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" title="Active Session" />
          </div>
        )}

        <button
          onClick={handleLogout}
          title={isCollapsed ? 'Sign Out' : undefined}
          className={`w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 text-xs font-semibold flex items-center justify-center space-x-2 border border-white/5 transition-colors ${
            isCollapsed ? 'p-2' : ''
          }`}
        >
          <LogOut className="w-3.5 h-3.5" />
          {!isCollapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar with Toggle */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0A0F1D] border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#5878FF] to-[#35C7D5] flex items-center justify-center p-0.5">
            <div className="w-full h-full bg-[#0B1020] rounded-[5px] flex items-center justify-center">
              <span className="text-white font-extrabold text-[11px]">VF</span>
            </div>
          </div>
          <span className="text-xs font-bold text-white tracking-tight">Admin CMS</span>
        </Link>

        <div className="flex items-center space-x-2">
          <Link
            href="/"
            target="_blank"
            className="p-1.5 rounded-lg bg-white/5 text-slate-400"
            title="Public Site"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-white border border-white/10"
            aria-label="Toggle admin navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        />
      )}

      {/* Mobile Slide-Out Drawer */}
      <aside
        className={`lg:hidden fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0A0F1D] border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar (Collapsible with Minimize Button) */}
      <aside
        className={`hidden lg:flex bg-[#0A0F1D] border-r border-white/10 flex-col justify-between shrink-0 h-screen sticky top-0 overflow-y-auto transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
