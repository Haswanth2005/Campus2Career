'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const skills = [
  { name: 'UX Research', level: 85, badge: 'Advanced', icon: 'psychology', color: 'bg-primary', barBg: 'bg-primary-container/30' },
  { name: 'Visual Design', level: 72, badge: 'Intermediate', icon: 'palette', color: 'bg-tertiary', barBg: 'bg-tertiary-container/30' },
  { name: 'Prototyping', level: 90, badge: 'Expert', icon: 'widgets', color: 'bg-secondary', barBg: 'bg-secondary-container/30' },
  { name: 'Design Systems', level: 60, badge: 'Intermediate', icon: 'grid_view', color: 'bg-primary-dim', barBg: 'bg-primary-container/30' },
  { name: 'User Testing', level: 78, badge: 'Advanced', icon: 'groups', color: 'bg-tertiary', barBg: 'bg-tertiary-container/30' },
];

const modules = [
  { title: 'Advanced UX Research Methods', lessons: 8, completed: 6, icon: 'biotech', bg: 'bg-primary-container/20' },
  { title: 'Design Systems Architecture', lessons: 12, completed: 3, icon: 'architecture', bg: 'bg-secondary-container/20' },
  { title: 'Motion Design Principles', lessons: 6, completed: 0, icon: 'animation', bg: 'bg-tertiary-container/20' },
];

export default function SkillLabPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
      <motion.header variants={fadeUp} custom={0}>
        <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Skill Lab</h1>
        <p className="text-on-surface-variant text-lg mb-8">Track your competencies, earn badges, and unlock new career opportunities.</p>
      </motion.header>

      {/* Skill Assessment */}
      <motion.section variants={fadeUp} custom={1} className="bg-white rounded-[2rem] p-8 shadow-sm mb-8">
        <h2 className="font-headline text-xl font-bold mb-6">Skill Assessment</h2>
        <div className="space-y-6">
          {skills.map((skill) => (
            <div key={skill.name} className="flex items-center gap-6">
              <div className={`w-10 h-10 rounded-xl ${skill.barBg} flex items-center justify-center`}>
                <span className={`material-symbols-outlined text-xl ${skill.color.replace('bg-', 'text-')}`}>{skill.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-on-surface">{skill.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${skill.barBg} ${skill.color.replace('bg-', 'text-')}`}>{skill.badge}</span>
                    <span className="text-xs text-on-surface-variant font-medium">{skill.level}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${skill.color} rounded-full transition-all duration-700`} style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Learning Modules */}
      <motion.section variants={fadeUp} custom={2}>
        <h2 className="font-headline text-xl font-bold mb-6">Recommended Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modules.map((mod) => (
            <div key={mod.title} className={`${mod.bg} rounded-2xl p-6 hover:scale-[1.02] transition-transform cursor-pointer group`}>
              <span className="material-symbols-outlined text-3xl mb-4">{mod.icon}</span>
              <h3 className="font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{mod.title}</h3>
              <p className="text-xs text-on-surface-variant mb-4">{mod.completed}/{mod.lessons} lessons completed</p>
              <div className="w-full h-1.5 bg-white/50 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(mod.completed / mod.lessons) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
