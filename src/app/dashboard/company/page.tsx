'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import supabase from '@/lib/supabase';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

interface InternshipPosting {
  id: string;
  title: string;
  type: string;
  location: string;
  status: string;
  created_at: string;
  _count?: { applications: number };
}

export default function CompanyDashboardPage() {
  const { profile } = useAuthStore();
  const [postings, setPostings] = useState<InternshipPosting[]>([]);
  const [stats, setStats] = useState({ active: 0, totalApplicants: 0, pendingReview: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!profile?.id) return;
      setLoading(true);

      try {
        // Load company's internships
        const { data: internships } = await supabase
          .from('internships')
          .select('*')
          .eq('company_id', profile.id)
          .order('created_at', { ascending: false });

        if (internships) {
          setPostings(internships);
          const activeCount = internships.filter(i => i.status === 'active').length;

          // Get total applicants for this company's internships
          const internshipIds = internships.map(i => i.id);
          let totalApplicants = 0;
          let pendingReview = 0;

          if (internshipIds.length > 0) {
            const { data: applications } = await supabase
              .from('applications')
              .select('status')
              .in('internship_id', internshipIds);

            if (applications) {
              totalApplicants = applications.length;
              pendingReview = applications.filter(a => a.status === 'pending').length;
            }
          }

          setStats({ active: activeCount, totalApplicants, pendingReview });
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };

    loadData();
  }, [profile?.id]);

  const getIconForType = (type: string) => {
    if (type === 'remote') return 'laptop_mac';
    if (type === 'hybrid') return 'apartment';
    return 'business';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      {/* Header */}
      <motion.header variants={fadeUp} custom={0} className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-background mb-2">Talent Overview</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">Manage your postings and track applicant progress from one centralized hub.</p>
      </motion.header>

      {/* Stats */}
      <motion.section variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
          <div className="flex flex-col gap-1 relative z-10">
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Live Now</span>
            <h3 className="text-4xl font-headline font-extrabold text-on-background">{loading ? '...' : stats.active}</h3>
            <p className="text-on-surface-variant font-medium">Active Internships</p>
          </div>
        </div>
        <div className="bg-primary-container p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
          <div className="flex flex-col gap-1 relative z-10">
            <span className="text-sm font-semibold text-on-primary-container uppercase tracking-widest opacity-80">Database Growth</span>
            <h3 className="text-4xl font-headline font-extrabold text-on-primary-container">{loading ? '...' : stats.totalApplicants}</h3>
            <p className="text-on-primary-container font-medium">Total Applicants</p>
          </div>
        </div>
        <div className="bg-tertiary-container p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/30 rounded-full blur-2xl" />
          <div className="flex flex-col gap-1 relative z-10">
            <span className="text-sm font-semibold text-on-tertiary-container uppercase tracking-widest">Action Required</span>
            <h3 className="text-4xl font-headline font-extrabold text-on-tertiary-container">{loading ? '...' : stats.pendingReview}</h3>
            <p className="text-on-tertiary-container font-medium">Pending Reviews</p>
          </div>
        </div>
      </motion.section>

      {/* Active Postings Table */}
      <motion.section variants={fadeUp} custom={2} className="bg-surface-container-low rounded-xl p-1 overflow-hidden mb-10">
        <div className="bg-surface-container-lowest rounded-xl shadow-sm">
          <div className="px-8 py-6 flex justify-between items-center bg-white/50 backdrop-blur-md rounded-t-xl border-b border-surface-container">
            <h2 className="font-headline text-xl font-bold text-on-surface">Your Postings</h2>
            <Link href="/dashboard/company/post-internship" className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-primary-dim transition-colors">
              <span className="material-symbols-outlined text-lg">add</span>
              Post New
            </Link>
          </div>

          {loading ? (
            <div className="px-8 py-12 text-center text-on-surface-variant">Loading...</div>
          ) : postings.length === 0 ? (
            <div className="px-8 py-12 text-center">
              <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">work_off</span>
              <p className="text-on-surface-variant mb-4">No internships posted yet</p>
              <Link href="/dashboard/company/post-internship" className="bg-primary text-white px-6 py-3 rounded-full font-bold inline-block">
                Post Your First Internship
              </Link>
            </div>
          ) : (
            <>
              {/* Table Header */}
              <div className="grid grid-cols-12 px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest bg-surface/50">
                <div className="col-span-5">Internship Role</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-2">Posted</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-1 text-right">Actions</div>
              </div>
              {/* Rows */}
              {postings.slice(0, 5).map((p) => (
                <div key={p.id} className="grid grid-cols-12 px-8 py-6 items-center hover:bg-surface-container-low/40 transition-all cursor-pointer group border-b border-surface-container/30 last:border-0">
                  <div className="col-span-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-container/30 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{getIconForType(p.type)}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-background text-base">{p.title}</h4>
                      <p className="text-xs text-on-surface-variant">{p.location || 'Remote'}</p>
                    </div>
                  </div>
                  <div className="col-span-2"><span className="text-sm font-medium text-on-surface capitalize">{p.type}</span></div>
                  <div className="col-span-2"><span className="text-sm text-on-surface-variant">{formatDate(p.created_at)}</span></div>
                  <div className="col-span-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.status === 'active' ? 'bg-secondary-container text-on-secondary-container' : 'bg-slate-200 text-slate-600'}`}>
                      {p.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="col-span-1 flex justify-end gap-2">
                    <Link href={`/internships/${p.id}`} className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all">
                      <span className="material-symbols-outlined">visibility</span>
                    </Link>
                    <Link href={`/dashboard/company/manage/${p.id}`} className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all">
                      <span className="material-symbols-outlined">edit</span>
                    </Link>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </motion.section>

      {/* Quick Actions */}
      <motion.section variants={fadeUp} custom={3} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Link href="/dashboard/company/applicants" className="bg-surface-container-low rounded-2xl p-8 flex flex-col justify-between border border-white relative overflow-hidden hover:shadow-lg transition-shadow">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">groups</span>
              <h3 className="font-headline text-xl font-bold text-on-background">Review Applicants</h3>
            </div>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              {stats.pendingReview > 0
                ? `You have ${stats.pendingReview} pending application${stats.pendingReview > 1 ? 's' : ''} to review.`
                : 'All caught up! No pending applications.'}
            </p>
            <span className="bg-primary text-on-primary px-8 py-3 rounded-full font-headline font-bold inline-flex items-center gap-2">
              <span>View All Applicants</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </span>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-gradient-to-br from-primary-fixed to-tertiary-fixed blur-3xl opacity-40" />
        </Link>

        <div className="flex flex-col gap-6">
          <h3 className="font-headline text-2xl font-bold text-on-background">Quick Tips</h3>
          <div className="flex gap-4 p-5 bg-surface-container-lowest rounded-xl border border-outline-variant/5 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
              <span className="material-symbols-outlined">tips_and_updates</span>
            </div>
            <p className="text-sm text-on-surface-variant">Applications usually spike on Tuesday afternoons. Consider posting new roles then for maximum visibility.</p>
          </div>
          <div className="flex gap-4 p-5 bg-surface-container-lowest rounded-xl border border-outline-variant/5 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-tertiary-container/30 flex items-center justify-center text-tertiary shrink-0">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <p className="text-sm text-on-surface-variant">Add specific skills and requirements to attract better-qualified candidates.</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
