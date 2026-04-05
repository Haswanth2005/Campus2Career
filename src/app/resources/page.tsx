'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const resources = [
  { title: 'AI Resume Builder', desc: 'Let our AI craft a perfectly formatted, ATS-optimized resume from your profile.', icon: 'auto_awesome', href: '/ai-resume-analyzer', bg: 'bg-primary-container/20', fg: 'text-primary' },
  { title: 'Career Assistant', desc: 'Get personalized career advice, interview prep, and skill recommendations.', icon: 'psychology', href: '/ai-assistant', bg: 'bg-secondary-container/20', fg: 'text-secondary' },
  { title: 'Skill Lab', desc: 'Interactive assessments and learning modules to build in-demand skills.', icon: 'terminal', href: '/dashboard/student/skill-lab', bg: 'bg-tertiary-container/20', fg: 'text-tertiary' },
  { title: 'Mentorship Program', desc: 'Connect with industry veterans for one-on-one career guidance.', icon: 'groups', href: '/mentorship', bg: 'bg-primary-container/20', fg: 'text-primary' },
  { title: 'Interview Prep', desc: 'Practice with AI-simulated interviews tailored to your target roles.', icon: 'mic', href: '/ai-assistant', bg: 'bg-secondary-container/20', fg: 'text-secondary' },
  { title: 'Career Blog', desc: 'Expert articles on career development, industry trends, and success stories.', icon: 'article', href: '/help', bg: 'bg-tertiary-container/20', fg: 'text-tertiary' },
];

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 py-20">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.header variants={fadeUp} custom={0} className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl font-extrabold font-headline tracking-tight text-on-surface mb-6">Career <span className="text-primary">Resources</span></h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">Everything you need to build, refine, and launch your professional career.</p>
          </motion.header>

          <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((r) => (
              <Link key={r.title} href={r.href} className={`${r.bg} rounded-2xl p-8 hover:scale-[1.02] transition-all cursor-pointer group block`}>
                <span className={`material-symbols-outlined ${r.fg} text-4xl mb-4`}>{r.icon}</span>
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{r.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{r.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-primary text-sm font-bold group-hover:gap-2 transition-all">
                  Explore <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
