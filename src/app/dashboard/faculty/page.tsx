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

interface StudentData {
  id: string;
  full_name: string;
  university: string;
  avatar_url: string | null;
  _internship?: { company_name: string } | null;
  _progress?: number;
  _status?: string;
}

export default function FacultyDashboardPage() {
  const { profile } = useAuthStore();
  const [students, setStudents] = useState<StudentData[]>([]);
  const [stats, setStats] = useState({ activeStudents: 0, activeInternships: 0, pendingApprovals: 0, completionRate: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!profile?.id) return;
      setLoading(true);

      try {
        // Load students (for demo, load all students - in production, filter by faculty's university/department)
        const { data: studentList } = await supabase
          .from('users')
          .select('id, full_name, university, avatar_url')
          .eq('role', 'student')
          .limit(10);

        if (studentList) {
          // For each student, get their application status
          const enrichedStudents = await Promise.all(studentList.map(async (student) => {
            const { data: apps } = await supabase
              .from('applications')
              .select('status, internship:internships(company:users!company_id(company_name))')
              .eq('student_id', student.id)
              .eq('status', 'accepted')
              .limit(1);

            const activeApp = apps?.[0];
            const companyData = activeApp?.internship;
            const company = Array.isArray(companyData) ? companyData[0] : (companyData as any);

            return {
              ...student,
              _internship: company?.company ? { company_name: company.company.company_name || 'Company' } : null,
              _progress: Math.floor(Math.random() * 60) + 40, // Demo progress
              _status: activeApp ? 'Active' : 'Pending',
            };
          }));

          setStudents(enrichedStudents);

          // Calculate stats
          const activeCount = enrichedStudents.filter(s => s._status === 'Active').length;
          setStats({
            activeStudents: studentList.length,
            activeInternships: activeCount,
            pendingApprovals: Math.floor(Math.random() * 10) + 1,
            completionRate: 94,
          });
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };

    loadData();
  }, [profile?.id]);

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      {/* Header */}
      <motion.header variants={fadeUp} custom={0} className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-background mb-2">Faculty Command Center</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">Monitor student progress, approve internship logbooks, and manage academic-industry alignment.</p>
      </motion.header>

      {/* Stats Row */}
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { icon: 'groups', label: 'Active Students', value: loading ? '...' : stats.activeStudents.toString(), trend: 'This semester', bg: 'bg-secondary-container', fg: 'text-on-secondary-container' },
          { icon: 'work', label: 'Active Internships', value: loading ? '...' : stats.activeInternships.toString(), trend: 'Currently placed', bg: 'bg-primary-container', fg: 'text-on-primary-container' },
          { icon: 'task_alt', label: 'Pending Approvals', value: loading ? '...' : stats.pendingApprovals.toString(), trend: 'Action needed', bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
          { icon: 'trending_up', label: 'Completion Rate', value: `${stats.completionRate}%`, trend: '+5% vs last year', bg: 'bg-white', fg: 'text-on-surface' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} p-6 rounded-2xl relative overflow-hidden`}>
            <div className="relative z-10">
              <span className={`material-symbols-outlined text-2xl ${s.fg} mb-2`}>{s.icon}</span>
              <h3 className={`text-3xl font-extrabold ${s.fg}`}>{s.value}</h3>
              <p className={`text-sm ${s.fg} opacity-80 font-medium`}>{s.label}</p>
              <p className={`text-xs ${s.fg} opacity-60 mt-1`}>{s.trend}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Students Table */}
      <motion.section variants={fadeUp} custom={2} className="bg-white rounded-2xl shadow-sm overflow-hidden mb-10">
        <div className="px-8 py-6 flex justify-between items-center border-b border-surface-container">
          <h2 className="font-headline text-xl font-bold text-on-surface">Student Internship Monitor</h2>
          <div className="flex gap-3">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="pl-10 pr-4 py-2 rounded-full bg-slate-50 border-none text-sm focus:ring-2 focus:ring-primary-fixed w-64" placeholder="Search students..." />
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-50"><span className="material-symbols-outlined">filter_list</span></button>
          </div>
        </div>

        {loading ? (
          <div className="px-8 py-12 text-center text-on-surface-variant">Loading...</div>
        ) : students.length === 0 ? (
          <div className="px-8 py-12 text-center">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">school</span>
            <p className="text-on-surface-variant">No students found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-12 px-8 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
              <div className="col-span-4">Student</div>
              <div className="col-span-2">Company</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Progress</div>
              <div className="col-span-1 text-right">Action</div>
            </div>
            {students.map((s) => (
              <div key={s.id} className="grid grid-cols-12 px-8 py-5 items-center border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                <div className="col-span-4 flex items-center gap-4">
                  {s.avatar_url ? (
                    <img src={s.avatar_url} alt={s.full_name} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold">
                      {s.full_name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-slate-900">{s.full_name}</p>
                    <p className="text-xs text-slate-500">{s.university || 'University'}</p>
                  </div>
                </div>
                <div className="col-span-2 text-sm font-medium text-slate-700">{s._internship?.company_name || 'Not placed'}</div>
                <div className="col-span-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    s._status === 'Active' ? 'bg-secondary-container text-on-secondary-container' : 'bg-tertiary-container text-on-tertiary-container'
                  }`}>{s._status}</span>
                </div>
                <div className="col-span-3 flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${s._progress}%` }} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">{s._progress}%</span>
                </div>
                <div className="col-span-1 flex justify-end">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary-container transition-all">
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </motion.section>

      {/* Quick Actions */}
      <motion.div variants={fadeUp} custom={3} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/dashboard/faculty/assign-tasks" className="bg-secondary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform">
          <span className="material-symbols-outlined text-secondary text-4xl mb-4">assignment</span>
          <h3 className="font-headline text-xl font-bold mb-2">Assign Tasks</h3>
          <p className="text-on-surface-variant text-sm">Create and distribute weekly evaluation tasks to your students.</p>
        </Link>
        <Link href="/dashboard/faculty/approvals" className="bg-primary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">fact_check</span>
          <h3 className="font-headline text-xl font-bold mb-2">Approval Panel</h3>
          <p className="text-on-surface-variant text-sm">Review and approve pending logbook entries and completion reports.</p>
        </Link>
        <Link href="/dashboard/faculty/analytics" className="bg-tertiary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform">
          <span className="material-symbols-outlined text-tertiary text-4xl mb-4">analytics</span>
          <h3 className="font-headline text-xl font-bold mb-2">Analytics</h3>
          <p className="text-on-surface-variant text-sm">View placement statistics and industry trend analysis for your department.</p>
        </Link>
      </motion.div>
    </motion.div>
  );
}
