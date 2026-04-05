'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const applicants = [
  { name: 'Priya Sharma', university: 'Stanford University', skills: ['UI/UX', 'Figma', 'Research'], match: 95, status: 'New', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY' },
  { name: 'Arjun Patel', university: 'MIT', skills: ['React', 'TypeScript', 'Node.js'], match: 88, status: 'Shortlisted', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE' },
  { name: 'Sarah Kim', university: 'UC Berkeley', skills: ['Python', 'ML', 'Data Viz'], match: 82, status: 'Interview', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACMU09XT84vgVWmCKucmOoe1Z1eyVTypioanef7sxNRiy2qiuyWWR2anTWjYx94R93O54TNpdGjwCBvSQyrnSBAPoy1n1k_-KonA1R9CwJpgdjDFlBu9WPVe6lf_LkWatt5uqDHE_ePCd16vjfcKiO6wirZP-2xZewgpXR8s5vHbVyuFccv1U1agABcLS2EbJYD-bbLGQYol600WRzqsMRyU8UGIV9ZFEytnRD5U4EB41DWYGFGjfBL01LPGaLIAV5wBeki98fc2A' },
  { name: 'Marco Chen', university: 'Harvard', skills: ['Go', 'AWS', 'Docker'], match: 76, status: 'New', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w' },
];

const statusColors: Record<string, string> = { 'New': 'bg-primary-container text-on-primary-container', 'Shortlisted': 'bg-secondary-container text-on-secondary-container', 'Interview': 'bg-tertiary-container text-on-tertiary-container' };

export default function ApplicantListPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Applicants</h1>
              <p className="text-on-surface-variant">UX/UI Design Intern • {applicants.length} candidates</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-surface-container-lowest rounded-full text-sm font-bold text-on-surface-variant border border-outline-variant/10">
                <span className="material-symbols-outlined text-sm mr-1 align-middle">filter_list</span>Filters
              </button>
              <button className="px-4 py-2 bg-primary text-on-primary rounded-full text-sm font-bold">
                <span className="material-symbols-outlined text-sm mr-1 align-middle">auto_awesome</span>AI Sort
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applicants.map((a) => (
              <div key={a.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img src={a.avatar} alt={a.name} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                      <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors">{a.name}</h3>
                      <p className="text-xs text-on-surface-variant">{a.university}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[a.status]}`}>{a.status}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {a.skills.map((s) => <span key={s} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-full">{s}</span>)}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
                    <span className="text-sm font-bold text-primary">{a.match}% Match</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
                    <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-200 transition-all">Message</button>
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
