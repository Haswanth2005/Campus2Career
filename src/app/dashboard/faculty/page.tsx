'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const students = [
  { name: 'Arjun Patel', dept: 'Computer Science', status: 'Active', statusColor: 'bg-secondary-container text-on-secondary-container', progress: 85, company: 'TechCorp', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE' },
  { name: 'Priya Sharma', dept: 'Data Science', status: 'Active', statusColor: 'bg-secondary-container text-on-secondary-container', progress: 72, company: 'FinanceAI', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY' },
  { name: 'Rahul Menon', dept: 'Mechanical', status: 'Pending', statusColor: 'bg-tertiary-container text-on-tertiary-container', progress: 45, company: 'AutoDrive', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w' },
  { name: 'Sneha Reddy', dept: 'BBA', status: 'Completed', statusColor: 'bg-primary-container text-on-primary-container', progress: 100, company: 'PrimeVentures', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACMU09XT84vgVWmCKucmOoe1Z1eyVTypioanef7sxNRiy2qiuyWWR2anTWjYx94R93O54TNpdGjwCBvSQyrnSBAPoy1n1k_-KonA1R9CwJpgdjDFlBu9WPVe6lf_LkWatt5uqDHE_ePCd16vjfcKiO6wirZP-2xZewgpXR8s5vHbVyuFccv1U1agABcLS2EbJYD-bbLGQYol600WRzqsMRyU8UGIV9ZFEytnRD5U4EB41DWYGFGjfBL01LPGaLIAV5wBeki98fc2A' },
];

export default function FacultyDashboardPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-10" style={{ background: 'radial-gradient(circle at top right, rgba(177,239,216,0.1) 0%, transparent 40%), radial-gradient(circle at bottom left, rgba(241,214,255,0.1) 0%, transparent 40%)' }}>
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          {/* Header */}
          <motion.header variants={fadeUp} custom={0} className="mb-12">
            <h1 className="font-headline text-5xl font-extrabold tracking-tight text-on-background mb-2">Faculty Command Center</h1>
            <p className="text-on-surface-variant text-lg max-w-2xl">Monitor student progress, approve internship logbooks, and manage academic-industry alignment from a single dashboard.</p>
          </motion.header>

          {/* Stats Row */}
          <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: 'groups', label: 'Active Students', value: '156', trend: '+12 this semester', bg: 'bg-secondary-container', fg: 'text-on-secondary-container' },
              { icon: 'work', label: 'Active Internships', value: '43', trend: '92% placement rate', bg: 'bg-primary-container', fg: 'text-on-primary-container' },
              { icon: 'task_alt', label: 'Pending Approvals', value: '8', trend: 'Action needed', bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
              { icon: 'trending_up', label: 'Completion Rate', value: '94%', trend: '+5% vs last year', bg: 'bg-white', fg: 'text-on-surface' },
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
          <motion.section variants={fadeUp} custom={2} className="bg-white rounded-2xl shadow-sm overflow-hidden mb-12">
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
            <div className="grid grid-cols-12 px-8 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
              <div className="col-span-4">Student</div>
              <div className="col-span-2">Company</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Progress</div>
              <div className="col-span-1 text-right">Action</div>
            </div>
            {students.map((s) => (
              <div key={s.name} className="grid grid-cols-12 px-8 py-5 items-center border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                <div className="col-span-4 flex items-center gap-4">
                  <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-slate-900">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.dept}</p>
                  </div>
                </div>
                <div className="col-span-2 text-sm font-medium text-slate-700">{s.company}</div>
                <div className="col-span-2"><span className={`px-3 py-1 rounded-full text-xs font-bold ${s.statusColor}`}>{s.status}</span></div>
                <div className="col-span-3 flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${s.progress}%` }} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">{s.progress}%</span>
                </div>
                <div className="col-span-1 flex justify-end">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary-container transition-all"><span className="material-symbols-outlined">visibility</span></button>
                </div>
              </div>
            ))}
          </motion.section>

          {/* Quick Actions */}
          <motion.div variants={fadeUp} custom={3} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-secondary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">assignment</span>
              <h3 className="font-headline text-xl font-bold mb-2">Assign Tasks</h3>
              <p className="text-on-surface-variant text-sm">Create and distribute weekly evaluation tasks to your students.</p>
            </div>
            <div className="bg-primary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">fact_check</span>
              <h3 className="font-headline text-xl font-bold mb-2">Approval Panel</h3>
              <p className="text-on-surface-variant text-sm">Review and approve pending logbook entries and completion reports.</p>
            </div>
            <div className="bg-tertiary-container/20 rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-tertiary text-4xl mb-4">analytics</span>
              <h3 className="font-headline text-xl font-bold mb-2">Analytics</h3>
              <p className="text-on-surface-variant text-sm">View placement statistics and industry trend analysis for your department.</p>
            </div>
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
