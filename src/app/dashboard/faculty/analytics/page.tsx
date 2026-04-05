'use client';

import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const placementData = [
  { month: 'Jan', placed: 12, applied: 45 },
  { month: 'Feb', placed: 18, applied: 62 },
  { month: 'Mar', placed: 24, applied: 78 },
  { month: 'Apr', placed: 31, applied: 91 },
  { month: 'May', placed: 27, applied: 84 },
  { month: 'Jun', placed: 38, applied: 105 },
];

const industryBreakdown = [
  { label: 'Technology', value: 42, color: 'bg-primary' },
  { label: 'Finance', value: 21, color: 'bg-secondary' },
  { label: 'Healthcare', value: 14, color: 'bg-tertiary' },
  { label: 'Marketing', value: 12, color: 'bg-amber-400' },
  { label: 'Other', value: 11, color: 'bg-slate-400' },
];

export default function FacultyAnalyticsPage() {
  const { profile } = useAuthStore();
  const maxPlaced = Math.max(...placementData.map(d => d.applied));

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      <motion.header variants={fadeUp} custom={0} className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-background mb-2">Analytics</h1>
        <p className="text-on-surface-variant text-lg">Placement statistics and industry trend analysis for your department.</p>
      </motion.header>

      {/* Summary Stats */}
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Students', value: '142', trend: '+12 this semester', icon: 'school', bg: 'bg-primary-container', fg: 'text-on-primary-container' },
          { label: 'Placed Students', value: '118', trend: '83% placement rate', icon: 'work', bg: 'bg-secondary-container', fg: 'text-on-secondary-container' },
          { label: 'Avg. Stipend', value: '$3,840', trend: '+8% YoY', icon: 'payments', bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
          { label: 'Completion Rate', value: '94%', trend: '+5% vs last year', icon: 'trending_up', bg: 'bg-white border border-slate-100', fg: 'text-on-surface' },
        ].map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} custom={i + 2} className={`${s.bg} p-6 rounded-2xl`}>
            <span className={`material-symbols-outlined text-2xl ${s.fg} mb-2`}>{s.icon}</span>
            <h3 className={`text-3xl font-extrabold ${s.fg}`}>{s.value}</h3>
            <p className={`text-sm ${s.fg} opacity-80 font-medium`}>{s.label}</p>
            <p className={`text-xs ${s.fg} opacity-60 mt-1`}>{s.trend}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Placement Chart */}
      <motion.div variants={fadeUp} custom={6} className="bg-white rounded-2xl p-8 shadow-sm mb-8">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Monthly Placement Activity</h2>
        <p className="text-sm text-on-surface-variant mb-8">Applications received vs. placements secured per month.</p>
        <div className="flex items-end gap-4 h-48">
          {placementData.map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end gap-1 h-40">
                <div
                  className="flex-1 bg-primary-container/50 rounded-t-lg transition-all duration-700"
                  style={{ height: `${(d.applied / maxPlaced) * 100}%` }}
                  title={`Applied: ${d.applied}`}
                />
                <div
                  className="flex-1 bg-primary rounded-t-lg transition-all duration-700"
                  style={{ height: `${(d.placed / maxPlaced) * 100}%` }}
                  title={`Placed: ${d.placed}`}
                />
              </div>
              <span className="text-xs font-bold text-on-surface-variant">{d.month}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-primary-container/50" /><span className="text-xs text-on-surface-variant">Applications</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-primary" /><span className="text-xs text-on-surface-variant">Placements</span></div>
        </div>
      </motion.div>

      {/* Industry Breakdown */}
      <motion.div variants={fadeUp} custom={7} className="bg-white rounded-2xl p-8 shadow-sm">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-6">Industry Breakdown</h2>
        <div className="space-y-4">
          {industryBreakdown.map((item) => (
            <div key={item.label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-semibold text-on-surface">{item.label}</span>
                <span className="text-sm font-bold text-on-surface-variant">{item.value}%</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
