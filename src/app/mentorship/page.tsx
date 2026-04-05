'use client';

import { motion } from 'framer-motion';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const mentors = [
  { name: 'Dr. Sarah Chen', role: 'Associate Professor, HCI', university: 'Stanford University', expertise: ['UX Research', 'Accessibility', 'Design Thinking'], availability: 'Open', sessions: 24, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY' },
  { name: 'James Wilson', role: 'Design Lead', university: 'Adobe', expertise: ['Product Design', 'Design Systems', 'Figma'], availability: 'Limited', sessions: 18, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE' },
  { name: 'Emily Rodriguez', role: 'Senior PM', university: 'Google', expertise: ['Product Strategy', 'Agile', 'Leadership'], availability: 'Open', sessions: 32, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8dkN5g7ZkXWMDVWDILQA62i04A-2ltS75sI9TH6oQcnDZR5M8FZJcPxvqzwrx6Ii77UG9ochmtbJ-q6bFTV3MWgeQXFSKcP7DdrfXXgYfvPOrP_xXMqdJA-ranKGHU4V4bEQd925u8FjFysjIn1pQrZCNejVtUGtiBgKa12yRIlwhPoUyYaVhdkQbSLQceXCqTbx0e7JFKwlgFaSOX7VaKl09N7Wb02BPnBO-Pei35VtTRmsyxPfxxAwtXtEk0rDNQ5eNn_4dvv4' },
];

export default function MentorshipPage() {
  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <DashboardTopBar />
        <div className="max-w-5xl mx-auto px-8 py-12">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.header variants={fadeUp} custom={0} className="mb-10">
              <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Mentorship</h1>
              <p className="text-on-surface-variant text-lg">Connect with industry experts and academic mentors for personalized career guidance.</p>
            </motion.header>

            <motion.div variants={fadeUp} custom={1} className="space-y-6">
              {mentors.map((m) => (
                <div key={m.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-6">
                    <img src={m.avatar} alt={m.name} className="w-16 h-16 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg text-on-surface">{m.name}</h3>
                          <p className="text-sm text-on-surface-variant">{m.role} • {m.university}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${m.availability === 'Open' ? 'bg-secondary-container text-on-secondary-container' : 'bg-tertiary-container text-on-tertiary-container'}`}>{m.availability}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {m.expertise.map((e) => <span key={e} className="px-3 py-1 bg-primary-container/20 text-primary text-xs font-bold rounded-full">{e}</span>)}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-on-surface-variant">{m.sessions} sessions completed</span>
                        <div className="flex gap-3">
                          <button className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-xs font-bold hover:bg-surface-container transition-all">View Profile</button>
                          <button className="px-5 py-2 bg-primary text-on-primary rounded-full text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Book Session</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
