'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logOut } from '@/lib/firebase';

interface SidebarItem {
  icon: string;
  label: string;
  href: string;
  filled?: boolean;
}

const studentNav: SidebarItem[] = [
  { icon: 'grid_view', label: 'Home', href: '/dashboard/student', filled: true },
  { icon: 'description', label: 'My Applications', href: '/dashboard/student/applications' },
  { icon: 'menu_book', label: 'Logbook', href: '/dashboard/student/logbook' },
  { icon: 'psychology', label: 'Skill Lab', href: '/dashboard/student/skill-lab' },
  { icon: 'auto_awesome', label: 'Resume AI', href: '/ai-resume-analyzer' },
  { icon: 'smart_toy', label: 'AI Assistant', href: '/ai-assistant' },
  { icon: 'groups', label: 'Mentorship', href: '/mentorship' },
  { icon: 'settings', label: 'Settings', href: '/settings' },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await logOut();
    router.push('/login');
  };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50 flex flex-col p-4 gap-2 z-40">
      <div className="px-4 py-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              school
            </span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-teal-900 leading-none">Student Portal</h1>
            <p className="text-xs text-slate-500 font-medium mt-1">Career Curator</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {studentNav.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 transition-transform duration-300 rounded-xl ${
                isActive
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-500 hover:bg-white/80 hover:translate-x-1'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-200/50 space-y-1">
        <div className="p-4 bg-teal-50 rounded-2xl mb-4">
          <p className="text-xs font-bold text-teal-800 uppercase tracking-wider mb-1">PRO PLAN</p>
          <p className="text-[11px] text-teal-600 mb-3">
            Get unlimited AI resume reviews and priority matches.
          </p>
          <Link href="/pricing" className="w-full py-2 bg-primary text-white text-xs font-bold rounded-full hover:shadow-lg transition-shadow block text-center">
            Upgrade to Pro
          </Link>
        </div>
        <Link
          href="/help"
          className="flex items-center gap-3 px-4 py-2 text-slate-500 text-sm font-medium hover:text-teal-600 transition-colors"
        >
          <span className="material-symbols-outlined text-lg">help</span>
          <span>Help Center</span>
        </Link>
        <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-2 text-slate-500 text-sm font-medium hover:text-error transition-colors w-full">
          <span className="material-symbols-outlined text-lg">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
