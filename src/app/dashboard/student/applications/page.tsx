'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import { getApplicationsByStudent, withdrawApplication, getApplicationStats } from '@/services/application-service';
import type { Application } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const stages = ['Applied', 'Reviewed', 'Interview', 'Assessment', 'Offer'];

const STATUS_STAGE: Record<string, number> = { pending: 1, reviewed: 2, shortlisted: 3, accepted: 5, rejected: 0, withdrawn: 0 };
const STATUS_LABEL: Record<string, string> = { pending: 'Applied', reviewed: 'Under Review', shortlisted: 'Shortlisted', accepted: 'Offer Received', rejected: 'Not Selected', withdrawn: 'Withdrawn' };
const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-surface-container text-on-surface-variant',
  reviewed: 'bg-tertiary-container text-on-tertiary-container',
  shortlisted: 'bg-primary-container text-on-primary-container',
  accepted: 'bg-secondary-container text-on-secondary-container',
  rejected: 'bg-error-container text-on-error-container',
  withdrawn: 'bg-slate-200 text-slate-600',
};

export default function ApplicationTrackerPage() {
  const { profile } = useAuthStore();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, pending: 0, reviewed: 0, shortlisted: 0, accepted: 0, rejected: 0 });
  const [filter, setFilter] = useState<string>('all');
  const [withdrawing, setWithdrawing] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        console.log('No profile ID, skipping application fetch');
        setLoading(false);
        return;
      }

      console.log('Fetching applications for student:', profile.id);
      setLoading(true);
      try {
        const [appsResult, statsResult] = await Promise.all([
          getApplicationsByStudent(profile.id),
          getApplicationStats(profile.id),
        ]);

        console.log('Applications result:', appsResult);
        console.log('Stats result:', statsResult);

        if (appsResult.success && appsResult.data) {
          setApps(appsResult.data);
        } else if (appsResult.error) {
          console.error('Application fetch error:', appsResult.error);
        }
        setStats(statsResult);
      } catch (e) {
        console.error('Application tracker error:', e);
      }
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const handleWithdraw = async (appId: string) => {
    if (!confirm('Are you sure you want to withdraw this application?')) return;

    setWithdrawing(appId);
    const result = await withdrawApplication(appId);
    if (result.success) {
      setApps(prev => prev.map(a => a.id === appId ? { ...a, status: 'withdrawn' } : a));
      setStats(prev => ({ ...prev, pending: Math.max(0, prev.pending - 1) }));
    }
    setWithdrawing(null);
  };

  const filteredApps = filter === 'all'
    ? apps
    : apps.filter(a => a.status === filter);

  const counts = {
    total: stats.total,
    inProgress: stats.reviewed + stats.shortlisted,
    interviews: stats.shortlisted,
    offers: stats.accepted,
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      <motion.header variants={fadeUp} custom={0}>
        <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Application Tracker</h1>
        <p className="text-on-surface-variant text-lg mb-8">Track every application from submission to offer.</p>
      </motion.header>

      {/* Stats Cards */}
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Applied', value: counts.total, bg: 'bg-white', icon: 'send' },
          { label: 'In Progress', value: counts.inProgress, bg: 'bg-primary-container/20', icon: 'pending_actions' },
          { label: 'Interviews', value: counts.interviews, bg: 'bg-tertiary-container/20', icon: 'video_call' },
          { label: 'Offers', value: counts.offers, bg: 'bg-secondary-container/20', icon: 'stars' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-5 flex items-center gap-4`}>
            <div className="w-12 h-12 rounded-xl bg-white/50 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl text-primary">{s.icon}</span>
            </div>
            <div>
              <p className="text-3xl font-bold text-on-surface">{s.value}</p>
              <p className="text-xs text-on-surface-variant font-medium">{s.label}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Filter Tabs */}
      <motion.div variants={fadeUp} custom={1.5} className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { value: 'all', label: 'All' },
          { value: 'pending', label: 'Pending' },
          { value: 'reviewed', label: 'Reviewed' },
          { value: 'shortlisted', label: 'Shortlisted' },
          { value: 'accepted', label: 'Accepted' },
          { value: 'rejected', label: 'Rejected' },
        ].map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              filter === f.value
                ? 'bg-primary text-white'
                : 'bg-white text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {f.label}
          </button>
        ))}
      </motion.div>

      {/* Applications List */}
      <motion.div variants={fadeUp} custom={2} className="space-y-4">
        {loading ? (
          [1, 2, 3].map(n => <div key={n} className="bg-white rounded-2xl p-6 animate-pulse h-28" />)
        ) : filteredApps.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl">
            <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">assignment</span>
            <h3 className="text-xl font-bold text-on-surface mb-2">
              {apps.length === 0 ? 'No applications yet' : 'No applications match this filter'}
            </h3>
            <p className="text-on-surface-variant mb-6">
              {apps.length === 0 ? 'Browse internships and apply to get started.' : 'Try a different filter.'}
            </p>
            {apps.length === 0 && (
              <Link href="/internships" className="bg-primary text-white px-6 py-3 rounded-full font-bold inline-block">
                Browse Internships
              </Link>
            )}
          </div>
        ) : filteredApps.map(app => {
          const stage = STATUS_STAGE[app.status] ?? 1;
          const internship = app.internship;
          const company = internship?.company;
          const canWithdraw = ['pending', 'reviewed'].includes(app.status);

          return (
            <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-container/20 rounded-2xl flex items-center justify-center font-bold text-primary">
                    {company?.company_name?.charAt(0) || internship?.title?.charAt(0) || '?'}
                  </div>
                  <div>
                    <Link href={`/internships/${internship?.id}`} className="font-bold text-on-surface hover:text-primary transition-colors">
                      {internship?.title || 'Internship'}
                    </Link>
                    <p className="text-sm text-on-surface-variant">
                      {company?.company_name || 'Company'} • Applied {new Date(app.applied_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1 rounded-full text-xs font-bold ${STATUS_COLOR[app.status] || 'bg-surface-container text-on-surface-variant'}`}>
                    {STATUS_LABEL[app.status] || app.status}
                  </span>
                  {canWithdraw && (
                    <button
                      onClick={() => handleWithdraw(app.id)}
                      disabled={withdrawing === app.id}
                      className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/20 transition-all disabled:opacity-50"
                      title="Withdraw application"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {withdrawing === app.id ? 'hourglass_empty' : 'close'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              {app.status !== 'rejected' && app.status !== 'withdrawn' && (
                <div className="flex items-center gap-1">
                  {stages.map((s, i) => (
                    <div key={s} className="flex-1 flex flex-col items-center gap-1">
                      <div className={`w-full h-1.5 rounded-full ${i < stage ? 'bg-primary' : 'bg-slate-100'}`} />
                      <span className={`text-[9px] font-bold ${i < stage ? 'text-primary' : 'text-slate-300'}`}>{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
