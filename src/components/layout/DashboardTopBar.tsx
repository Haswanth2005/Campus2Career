'use client';

import Link from 'next/link';

interface DashboardTopBarProps {
  userName?: string;
  userSubtitle?: string;
  userImage?: string;
  showSearch?: boolean;
}

export default function DashboardTopBar({
  userName = 'Alex Rivera',
  userSubtitle = 'Stanford University',
  userImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w',
  showSearch = true,
}: DashboardTopBarProps) {
  return (
    <header className="sticky top-0 w-full z-30 bg-white/60 backdrop-blur-xl shadow-sm px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4 flex-1">
        {showSearch && (
          <div className="relative w-full max-w-md">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              className="w-full bg-slate-100/50 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary-fixed"
              placeholder="Search internships, skills, or mentors..."
              type="text"
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Link href="/notifications" className="p-2 text-slate-600 hover:bg-slate-100/50 rounded-full transition-all">
            <span className="material-symbols-outlined">notifications</span>
          </Link>
          <Link href="/messages" className="p-2 text-slate-600 hover:bg-slate-100/50 rounded-full transition-all">
            <span className="material-symbols-outlined">chat_bubble</span>
          </Link>
          <Link href="/settings" className="p-2 text-slate-600 hover:bg-slate-100/50 rounded-full transition-all">
            <span className="material-symbols-outlined">settings</span>
          </Link>
        </div>
        <div className="h-8 w-[1px] bg-slate-200 mx-2" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900 leading-none">{userName}</p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tight">{userSubtitle}</p>
          </div>
          <img
            alt="User profile"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
            src={userImage}
          />
        </div>
      </div>
    </header>
  );
}
