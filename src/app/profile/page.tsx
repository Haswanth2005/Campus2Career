'use client';

import { motion } from 'framer-motion';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const skills = ['UI/UX Design', 'Figma', 'React.js', 'TypeScript', 'User Research', 'Prototyping'];
const experiences = [
  { role: 'UX Design Intern', company: 'Figma', period: 'Jun 2023 – Sep 2023', desc: 'Redesigned the onboarding flow, improving user activation by 18%.' },
  { role: 'Research Assistant', company: 'Stanford HCI Lab', period: 'Jan 2023 – May 2023', desc: 'Conducted usability studies on accessibility features for mobile interfaces.' },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <DashboardTopBar />
        <div className="max-w-5xl mx-auto px-8 py-12">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            {/* Profile Header */}
            <motion.div variants={fadeUp} custom={0} className="bg-white rounded-[2rem] p-8 shadow-sm relative overflow-hidden mb-8">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/20 rounded-full blur-[80px]" />
              <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                <div className="relative">
                  <img alt="Profile" className="w-32 h-32 rounded-full object-cover ring-4 ring-white shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG5X8UxfZIEGc265-ClCLcY4ncu1ak2IMoq3Td58keE_3V81lKloHXEkBy4zdq4HvfxnqooBzrpK0wEVLCrSL10Ho4PC5JDEO3y_nI1pMH2XoghVQjR8zmzZMtpz5OKvc9Vp2z-xihBYGwIcL6_oL6sbvpE_roEvL6bwenWa1gkJhth_w_5e3z51IEYGmza9qcDjiM_sG-V_7G3QNwRAZiOErXr9lXpRFuqz5mvwK_n72LyecVD9gO40BxIJt-u1Sa4C0m8g1aGW8" />
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-secondary rounded-full border-4 border-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  </div>
                </div>
                <div className="text-center md:text-left flex-1">
                  <h1 className="font-headline text-3xl font-extrabold text-on-surface mb-1">Alex Thompson</h1>
                  <p className="text-on-surface-variant mb-4">Computer Science Senior • Stanford University</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                    {skills.map((s) => (<span key={s} className="px-3 py-1 bg-primary-container/20 text-primary text-xs font-bold rounded-full">{s}</span>))}
                  </div>
                  <div className="flex items-center gap-6 text-sm text-on-surface-variant">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span>Palo Alto, CA</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">link</span>alex-dev.studio</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">calendar_today</span>Grad 2025</span>
                  </div>
                </div>
                <Link href="/settings" className="px-6 py-3 bg-primary text-on-primary rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-lg shadow-primary/20">Edit Profile</Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Applications', value: '12', icon: 'description' },
                { label: 'Interviews', value: '4', icon: 'groups' },
                { label: 'AI Score', value: '92', icon: 'auto_awesome' },
                { label: 'Skills', value: '6', icon: 'psychology' },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-5 text-center shadow-sm">
                  <span className="material-symbols-outlined text-primary text-2xl mb-2">{s.icon}</span>
                  <p className="text-2xl font-bold text-on-surface">{s.value}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{s.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Bio */}
            <motion.div variants={fadeUp} custom={2} className="bg-white rounded-2xl p-8 shadow-sm mb-8">
              <h2 className="font-headline text-xl font-bold mb-4">About</h2>
              <p className="text-on-surface-variant leading-relaxed">Passionate designer and developer bridging the gap between human-centric design and technical performance. Currently researching accessible interface patterns at Stanford&apos;s HCI Lab. Seeking summer 2025 internship opportunities in product design.</p>
            </motion.div>

            {/* Experience */}
            <motion.div variants={fadeUp} custom={3} className="bg-white rounded-2xl p-8 shadow-sm mb-8">
              <h2 className="font-headline text-xl font-bold mb-6">Experience</h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.role} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-container/20 rounded-xl flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-primary">work</span></div>
                    <div>
                      <h3 className="font-bold text-on-surface">{exp.role}</h3>
                      <p className="text-sm text-on-surface-variant">{exp.company} • {exp.period}</p>
                      <p className="text-sm text-on-surface-variant mt-1">{exp.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={fadeUp} custom={4} className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-headline text-xl font-bold mb-6">Education</h2>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-secondary-container/20 rounded-xl flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-secondary">school</span></div>
                <div>
                  <h3 className="font-bold text-on-surface">Stanford University</h3>
                  <p className="text-sm text-on-surface-variant">B.S. Computer Science • 2021 – 2025</p>
                  <p className="text-sm text-on-surface-variant mt-1">GPA: 3.85/4.0 • Dean&apos;s List • HCI Research Lab</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
