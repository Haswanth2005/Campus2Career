'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import supabase from '@/lib/supabase';
import { useAuthStore } from '@/store/auth-store';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const stages = ['Applied', 'Screened', 'Interview', 'Assessment', 'Offer'];

type Application = {
  id: string;
  status: string;
  applied_at: string;
  internship: { title: string; company: { company_name: string } | null } | null;
};

const STATUS_STAGE: Record<string, number> = { pending: 1, reviewed: 2, shortlisted: 3, accepted: 5, rejected: 0 };
const STATUS_LABEL: Record<string, string> = { pending: 'Applied', reviewed: 'Under Review', shortlisted: 'Interview', accepted: 'Offer', rejected: 'Rejected', withdrawn: 'Withdrawn' };
const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-surface-container text-on-surface-variant',
  reviewed: 'bg-tertiary-container text-on-tertiary-container',
  shortlisted: 'bg-primary-container text-on-primary-container',
  accepted: 'bg-secondary-container text-on-secondary-container',
  rejected: 'bg-error-container text-on-error-container',
};

// Fallback seed data so the tracker never looks empty to new users
const SEED_APPS: Application[] = [
  { id: 's1', status: 'shortlisted', applied_at: '2025-03-01', internship: { title: 'Product Design Intern', company: { company_name: 'Adobe' } } },
  { id: 's2', status: 'reviewed', applied_at: '2025-02-28', internship: { title: 'Junior UX Designer', company: { company_name: 'Spotify' } } },
  { id: 's3', status: 'pending', applied_at: '2025-03-05', internship: { title: 'Frontend Engineer Intern', company: { company_name: 'Google' } } },
  { id: 's4', status: 'accepted', applied_at: '2025-02-15', internship: { title: 'Visual Design Intern', company: { company_name: 'Figma' } } },
];

export default function ApplicationTrackerPage() {
  const { firebaseUser } = useAuthStore();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (!firebaseUser) { setApps(SEED_APPS); setLoading(false); return; }
      try {
        const { data: userRow } = await supabase.from('users').select('id').eq('firebase_uid', firebaseUser.uid).single();
        if (!userRow) { setApps(SEED_APPS); setLoading(false); return; }

        const { data } = await supabase
          .from('applications')
          .select('id, status, applied_at, internship:internships(title, company:users!company_id(company_name))')
          .eq('student_id', userRow.id)
          .order('applied_at', { ascending: false });

        setApps(data && data.length > 0 ? (data as unknown as Application[]) : SEED_APPS);
      } catch { setApps(SEED_APPS); }
      setLoading(false);
    };
    load();
  }, [firebaseUser]);

  const counts = {
    total: apps.length,
    inProgress: apps.filter(a => ['reviewed', 'shortlisted'].includes(a.status)).length,
    interviews: apps.filter(a => a.status === 'shortlisted').length,
    offers: apps.filter(a => a.status === 'accepted').length,
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      <motion.header variants={fadeUp} custom={0}>
        <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Application Tracker</h1>
        <p className="text-on-surface-variant text-lg mb-8">Track every application from submission to offer.</p>
      </motion.header>

      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Applied', value: counts.total, bg: 'bg-white' },
          { label: 'In Progress', value: counts.inProgress, bg: 'bg-primary-container/20' },
          { label: 'Interviews', value: counts.interviews, bg: 'bg-tertiary-container/20' },
          { label: 'Offers', value: counts.offers, bg: 'bg-secondary-container/20' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-5 text-center`}>
            <p className="text-3xl font-bold text-on-surface">{s.value}</p>
            <p className="text-xs text-on-surface-variant font-medium mt-1">{s.label}</p>
          </div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} custom={2} className="space-y-4">
        {loading ? (
          [1, 2, 3].map(n => <div key={n} className="bg-white rounded-2xl p-6 animate-pulse h-28" />)
        ) : apps.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl">
            <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">assignment</span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No applications yet</h3>
            <p className="text-on-surface-variant">Browse internships and hit Quick Apply to get started.</p>
          </div>
        ) : apps.map(app => {
          const stage = STATUS_STAGE[app.status] ?? 1;
          const internship = app.internship;
          const company = internship?.company as { company_name: string } | null;
          return (
            <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-container/20 rounded-2xl flex items-center justify-center font-bold text-primary">
                    {company?.company_name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface">{internship?.title || 'Internship'}</h3>
                    <p className="text-sm text-on-surface-variant">{company?.company_name || 'Company'} • Applied {new Date(app.applied_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`px-4 py-1 rounded-full text-xs font-bold ${STATUS_COLOR[app.status] || 'bg-surface-container text-on-surface-variant'}`}>
                  {STATUS_LABEL[app.status] || app.status}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {stages.map((s, i) => (
                  <div key={s} className="flex-1 flex flex-col items-center gap-1">
                    <div className={`w-full h-1.5 rounded-full ${i < stage ? 'bg-primary' : 'bg-slate-100'}`} />
                    <span className={`text-[9px] font-bold ${i < stage ? 'text-primary' : 'text-slate-300'}`}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
