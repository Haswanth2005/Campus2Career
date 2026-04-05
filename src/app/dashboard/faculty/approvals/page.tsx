'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const approvals = [
  { student: 'Arjun Patel', type: 'Logbook Entry', week: 'Week 8', company: 'TechCorp', submitted: '2 hours ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE' },
  { student: 'Priya Sharma', type: 'Completion Report', week: 'Final', company: 'FinanceAI', submitted: '5 hours ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY' },
  { student: 'Rahul Menon', type: 'Weekly Task', week: 'Week 5', company: 'AutoDrive', submitted: '1 day ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w' },
];

export default function ApprovalPanelPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Approval Panel</h1>
              <p className="text-on-surface-variant">Review and approve pending student submissions.</p>
            </div>
            <span className="px-4 py-2 bg-tertiary-container text-on-tertiary-container rounded-full text-sm font-bold">{approvals.length} Pending</span>
          </div>

          <div className="space-y-4">
            {approvals.map((a) => (
              <div key={a.student + a.type} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img src={a.avatar} alt={a.student} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h3 className="font-bold text-on-surface">{a.student}</h3>
                      <p className="text-xs text-on-surface-variant">{a.company} • {a.submitted}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-primary-container/30 text-primary text-xs font-bold rounded-full">{a.type}</span>
                    <p className="text-xs text-on-surface-variant mt-1">{a.week}</p>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <button className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-sm font-bold hover:bg-surface-container transition-colors">View Details</button>
                  <button className="px-4 py-2 bg-error/10 text-error rounded-full text-sm font-bold hover:bg-error/20 transition-colors">Request Changes</button>
                  <button className="px-6 py-2 bg-secondary text-on-secondary rounded-full text-sm font-bold shadow-lg shadow-secondary/20 hover:scale-105 transition-transform">Approve</button>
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
