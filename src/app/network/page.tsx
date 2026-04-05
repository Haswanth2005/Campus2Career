'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const people = [
  { name: 'Dr. Sarah Chen', role: 'Faculty Mentor', university: 'Stanford University', expertise: ['HCI', 'UX Research'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY', mutual: 12 },
  { name: 'James Wilson', role: 'Design Lead', university: 'Adobe', expertise: ['Product Design', 'Design Systems'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK3xTkTMJtaaVFvPy8DRO4gJc9NlC2_zN1NEuttX3Ha-YagmTS_uaJzu_hZdSMeUaxr1OL0QodTPiR5n06keBlSGIIGAd3rJ7MdVqRTlFvTrKcZNQLwoLDanFTvO97S2kYn8l2_O_TitIA7t7-hcVyLkXaUPF62BXrKZbbRPFX2VnmPy_yWuu1P5OMbbfG9WL7zhQIw8DKwAel_x5bTgF2DHFnLDCtivk8ACmeBRFEH0t8nt6u_bRmT--zeYOvFAy86ICFEx5rCEE', mutual: 8 },
  { name: 'Priya Sharma', role: 'ML Engineer', university: 'MIT', expertise: ['Python', 'Machine Learning'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACMU09XT84vgVWmCKucmOoe1Z1eyVTypioanef7sxNRiy2qiuyWWR2anTWjYx94R93O54TNpdGjwCBvSQyrnSBAPoy1n1k_-KonA1R9CwJpgdjDFlBu9WPVe6lf_LkWatt5uqDHE_ePCd16vjfcKiO6wirZP-2xZewgpXR8s5vHbVyuFccv1U1agABcLS2EbJYD-bbLGQYol600WRzqsMRyU8UGIV9ZFEytnRD5U4EB41DWYGFGjfBL01LPGaLIAV5wBeki98fc2A', mutual: 15 },
  { name: 'Marco Chen', role: 'Startup Founder', university: 'Harvard', expertise: ['Business', 'Strategy'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB33eXabrB1GQ99nFTjoeyBECC73Xe58KlM6aKPruYWZMbpNIj9k8g9oQMQpFIvh89V6tkBdzMypX3n4cdTuZPbo8hdLxVChBitgLbc6RvO_2BJGMD0MGdvxD77Hf7Rdj7JYhE7xokCSGfU0czq9KXVm4Mmny2YSCfSrF_BLgeckLJSns9BF2x9alKe8Gu3kylQaPzL6G0fxDWRt9pFJTmf6vuuosE3qdJe_9Z2W0BNjjQkvYT52Cyt3u73ViAiCjgTXJb4hV_qE3w', mutual: 5 },
  { name: 'Emily Rodriguez', role: 'Product Manager', university: 'Google', expertise: ['Product Strategy', 'Agile'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8dkN5g7ZkXWMDVWDILQA62i04A-2ltS75sI9TH6oQcnDZR5M8FZJcPxvqzwrx6Ii77UG9ochmtbJ-q6bFTV3MWgeQXFSKcP7DdrfXXgYfvPOrP_xXMqdJA-ranKGHU4V4bEQd925u8FjFysjIn1pQrZCNejVtUGtiBgKa12yRIlwhPoUyYaVhdkQbSLQceXCqTbx0e7JFKwlgFaSOX7VaKl09N7Wb02BPnBO-Pei35VtTRmsyxPfxxAwtXtEk0rDNQ5eNn_4dvv4', mutual: 20 },
  { name: 'Raj Patel', role: 'Data Scientist', university: 'UC Berkeley', expertise: ['Data Analysis', 'R', 'SQL'], avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsNmNVE0yE3ynig3gMECfagoaIkyL1x99HZ_vFqlHHg2G96aJiKP2th-ZWwTNDgyYK5mY34nDL7OgzEh0CbRaZEJoPbkeZyNzq3rNwUbnglWLkvPGqf3x-zlApad7ue-5_0P7gXdDHdJ-SubBhyQeAD84ez7ffsexiDYE8zkhRRO3fp67mO3R5cDSqyaC3yVaGECS97vJkYbz19n42EYDuGFlduJ3nxuULT1coWN6H8RgmHiWbYEm-df75sK7vRp_VoRv3aJ81UeE', mutual: 7 },
];

export default function NetworkPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 py-20">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.header variants={fadeUp} custom={0} className="mb-12">
            <h1 className="font-headline text-5xl font-extrabold tracking-tight text-on-surface mb-2">Your <span className="text-primary">Network</span></h1>
            <p className="text-on-surface-variant text-lg max-w-2xl">Connect with mentors, peers, and industry leaders to accelerate your career growth.</p>
          </motion.header>

          <motion.div variants={fadeUp} custom={1} className="relative max-w-xl mb-10">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
            <input className="w-full pl-14 pr-6 py-4 bg-white border-none rounded-full focus:ring-2 focus:ring-primary-fixed shadow-sm text-on-surface font-medium" placeholder="Search by name, role, or expertise..." />
          </motion.div>

          <motion.div variants={fadeUp} custom={2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {people.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center gap-4 mb-4">
                  <img src={p.avatar} alt={p.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors">{p.name}</h3>
                    <p className="text-xs text-on-surface-variant">{p.role} • {p.university}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.expertise.map((e) => <span key={e} className="px-3 py-1 bg-primary-container/20 text-primary text-[10px] font-bold rounded-full">{e}</span>)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant">{p.mutual} mutual connections</span>
                  <button className="px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all">Connect</button>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
