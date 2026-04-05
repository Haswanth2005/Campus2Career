'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const students = [
  { name: 'Arjun Patel', dept: 'Computer Science', company: 'TechCorp', progress: 85, status: 'Active', attendance: '95%', lastActive: '2h ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE' },
  { name: 'Priya Sharma', dept: 'Data Science', company: 'FinanceAI', progress: 72, status: 'Active', attendance: '88%', lastActive: '1d ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY' },
  { name: 'Rahul Menon', dept: 'Mechanical', company: 'AutoDrive', progress: 45, status: 'At Risk', attendance: '68%', lastActive: '3d ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w' },
  { name: 'Sneha Reddy', dept: 'BBA', company: 'PrimeVentures', progress: 100, status: 'Completed', attendance: '98%', lastActive: '1w ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACMU09XT84vgVWmCKucmOoe1Z1eyVTypioanef7sxNRiy2qiuyWWR2anTWjYx94R93O54TNpdGjwCBvSQyrnSBAPoy1n1k_-KonA1R9CwJpgdjDFlBu9WPVe6lf_LkWatt5uqDHE_ePCd16vjfcKiO6wirZP-2xZewgpXR8s5vHbVyuFccv1U1agABcLS2EbJYD-bbLGQYol600WRzqsMRyU8UGIV9ZFEytnRD5U4EB41DWYGFGjfBL01LPGaLIAV5wBeki98fc2A' },
];

const statusColors: Record<string, string> = { 'Active': 'bg-secondary-container text-on-secondary-container', 'At Risk': 'bg-error-container/20 text-error', 'Completed': 'bg-primary-container text-on-primary-container' };

export default function StudentMonitorPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Student Monitor</h1>
          <p className="text-on-surface-variant text-lg mb-10">Track individual student progress, attendance, and internship performance.</p>

          <div className="space-y-4">
            {students.map((s) => (
              <div key={s.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-6">
                  <img src={s.avatar} alt={s.name} className="w-14 h-14 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-on-surface">{s.name}</h3>
                        <p className="text-xs text-on-surface-variant">{s.dept} • {s.company}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center"><p className="text-xs text-on-surface-variant">Attendance</p><p className="text-sm font-bold text-on-surface">{s.attendance}</p></div>
                        <div className="text-center"><p className="text-xs text-on-surface-variant">Last Active</p><p className="text-sm font-bold text-on-surface">{s.lastActive}</p></div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[s.status]}`}>{s.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${s.progress >= 80 ? 'bg-secondary' : s.progress >= 50 ? 'bg-primary' : 'bg-error'}`} style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs font-bold text-on-surface-variant">{s.progress}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
