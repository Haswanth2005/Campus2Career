'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ROUTES } from '@/lib/constants';

const navLinks = [
  { label: 'Dashboard', href: ROUTES.HOME },
  { label: 'Internships', href: ROUTES.INTERNSHIP_MARKETPLACE },
  { label: 'Network', href: '/network' },
  { label: 'Resources', href: '/resources' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 w-full z-50 bg-white/60 backdrop-blur-xl shadow-sm"
    >
      <nav className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
        {/* Left section */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold tracking-tight text-teal-900 font-headline">
            Campus2Career
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-headline font-semibold transition-all ${
                    isActive
                      ? 'text-teal-700 border-b-2 border-teal-700 pb-1'
                      : 'text-slate-600 hover:text-teal-600'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-1 text-slate-500 mr-4">
            <Link href="/notifications" className="p-2 hover:bg-slate-100/50 rounded-full transition-all active:scale-90">
              <span className="material-symbols-outlined">notifications</span>
            </Link>
            <Link href="/messages" className="p-2 hover:bg-slate-100/50 rounded-full transition-all active:scale-90">
              <span className="material-symbols-outlined">chat_bubble</span>
            </Link>
            <Link href="/settings" className="p-2 hover:bg-slate-100/50 rounded-full transition-all active:scale-90">
              <span className="material-symbols-outlined">settings</span>
            </Link>
          </div>
          <Link
            href={ROUTES.LOGIN}
            className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold hover:bg-primary-dim transition-all active:scale-95 shadow-md"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
