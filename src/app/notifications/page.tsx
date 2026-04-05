'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';

const notifications = [
  { id: 1, type: 'match', icon: 'auto_awesome', title: 'New AI Match', desc: 'Product Design Intern at Adobe matches your profile 95%!', time: '2 min ago', read: false, bg: 'bg-primary-container/20 text-primary' },
  { id: 2, type: 'application', icon: 'check_circle', title: 'Application Update', desc: 'Your application for Spotify UX Designer moved to Interview stage.', time: '1 hour ago', read: false, bg: 'bg-secondary-container/20 text-secondary' },
  { id: 3, type: 'message', icon: 'chat_bubble', title: 'New Message', desc: 'Dr. Sarah Chen sent you a mentorship session invitation.', time: '3 hours ago', read: false, bg: 'bg-tertiary-container/20 text-tertiary' },
  { id: 4, type: 'skill', icon: 'psychology', title: 'Skill Lab Complete', desc: "You've earned the 'UX Research Pro' badge!", time: '1 day ago', read: true, bg: 'bg-primary-container/20 text-primary' },
  { id: 5, type: 'system', icon: 'info', title: 'System Update', desc: 'Campus2Career v2.0 is now live with AI Career Assistant.', time: '2 days ago', read: true, bg: 'bg-surface-container text-on-surface-variant' },
];

export default function NotificationsPage() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <DashboardTopBar />
        <div className="max-w-4xl mx-auto px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-extrabold text-on-surface tracking-tight font-headline">Notifications</h1>
              <p className="text-on-surface-variant mt-1">Stay updated on your career journey.</p>
            </div>
            <button className="text-primary text-sm font-bold hover:underline">Mark all as read</button>
          </div>

          <div className="flex gap-2 mb-8">
            {['all', 'unread', 'matches', 'applications'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all ${filter === f ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'}`}>{f}</button>
            ))}
          </div>

          <div className="space-y-3">
            {notifications.map((n) => (
              <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={`flex items-start gap-4 p-5 rounded-2xl transition-all cursor-pointer group ${n.read ? 'bg-surface-container-lowest hover:bg-surface-container-low' : 'bg-white shadow-sm hover:shadow-md border-l-4 border-primary'}`}>
                <div className={`w-10 h-10 rounded-xl ${n.bg} flex items-center justify-center shrink-0`}><span className="material-symbols-outlined">{n.icon}</span></div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{n.title}</p>
                  <p className="text-xs text-on-surface-variant mt-1">{n.desc}</p>
                </div>
                <span className="text-[10px] text-outline-variant whitespace-nowrap mt-1">{n.time}</span>
                {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />}
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
