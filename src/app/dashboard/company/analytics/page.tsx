'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const weeklyApplications = [
  { day: 'Mon', count: 8 },
  { day: 'Tue', count: 23 },
  { day: 'Wed', count: 15 },
  { day: 'Thu', count: 19 },
  { day: 'Fri', count: 12 },
  { day: 'Sat', count: 5 },
  { day: 'Sun', count: 3 },
];

const topSkills = [
  { skill: 'React / Next.js', count: 34 },
  { skill: 'Python', count: 28 },
  { skill: 'TypeScript', count: 22 },
  { skill: 'Figma / UX', count: 18 },
  { skill: 'SQL', count: 15 },
];

const maxCount = Math.max(...weeklyApplications.map(d => d.count));

export default function CompanyAnalyticsPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      <motion.header variants={fadeUp} custom={0} className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-background mb-2">Analytics</h1>
        <p className="text-on-surface-variant text-lg">Understand your talent acquisition performance and pipeline metrics.</p>
      </motion.header>

      {/* Summary Stats */}
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Views', value: '2,847', trend: '+14% this week', icon: 'visibility', bg: 'bg-primary-container', fg: 'text-on-primary-container' },
          { label: 'Total Applicants', value: '186', trend: '+23 this week', icon: 'groups', bg: 'bg-secondary-container', fg: 'text-on-secondary-container' },
          { label: 'Shortlisted', value: '34', trend: '18% shortlist rate', icon: 'task_alt', bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
          { label: 'Avg. Time to Hire', value: '12 days', trend: '-3 days vs last month', icon: 'schedule', bg: 'bg-white border border-slate-100', fg: 'text-on-surface' },
        ].map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} custom={i + 2} className={`${s.bg} p-6 rounded-2xl`}>
            <span className={`material-symbols-outlined text-2xl ${s.fg} mb-2`}>{s.icon}</span>
            <h3 className={`text-3xl font-extrabold ${s.fg}`}>{s.value}</h3>
            <p className={`text-sm ${s.fg} opacity-80 font-medium`}>{s.label}</p>
            <p className={`text-xs ${s.fg} opacity-60 mt-1`}>{s.trend}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Applications by Day of Week */}
        <motion.div variants={fadeUp} custom={6} className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Applications by Day</h2>
          <p className="text-sm text-on-surface-variant mb-8">When candidates are most active this week.</p>
          <div className="flex items-end gap-3 h-40">
            {weeklyApplications.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-bold text-on-surface-variant">{d.count}</span>
                <div
                  className="w-full bg-primary rounded-t-lg transition-all duration-700"
                  style={{ height: `${(d.count / maxCount) * 120}px` }}
                />
                <span className="text-xs font-bold text-on-surface-variant">{d.day}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Skills */}
        <motion.div variants={fadeUp} custom={7} className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Top Candidate Skills</h2>
          <p className="text-sm text-on-surface-variant mb-6">Most common skills across all applicants.</p>
          <div className="space-y-4">
            {topSkills.map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-semibold text-on-surface">{item.skill}</span>
                  <span className="text-sm font-bold text-on-surface-variant">{item.count} candidates</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000"
                    style={{ width: `${(item.count / topSkills[0].count) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
