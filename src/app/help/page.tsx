'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const categories = [
  { icon: 'rocket_launch', title: 'Getting Started', desc: 'Account setup, onboarding, and first steps.', count: '12 articles', bg: 'bg-primary-container/20', fg: 'text-primary' },
  { icon: 'work', title: 'Internships', desc: 'Applying, tracking, and managing internship posts.', count: '18 articles', bg: 'bg-secondary-container/20', fg: 'text-secondary' },
  { icon: 'psychology', title: 'Skill Lab', desc: 'Assessments, badges, and learning paths.', count: '9 articles', bg: 'bg-tertiary-container/20', fg: 'text-tertiary' },
  { icon: 'auto_awesome', title: 'AI Features', desc: 'Resume AI, Career Assistant, and matching.', count: '7 articles', bg: 'bg-primary-container/20', fg: 'text-primary' },
  { icon: 'payments', title: 'Billing & Plans', desc: 'Subscription, pricing, and payment methods.', count: '5 articles', bg: 'bg-secondary-container/20', fg: 'text-secondary' },
  { icon: 'security', title: 'Privacy & Security', desc: 'Account protection and data handling.', count: '6 articles', bg: 'bg-tertiary-container/20', fg: 'text-tertiary' },
];

export default function HelpPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 py-20">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          {/* Hero */}
          <motion.header variants={fadeUp} custom={0} className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold font-headline tracking-tight text-on-surface mb-6">Help & <span className="text-primary">Support</span></h1>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">Find answers, explore guides, and connect with our support team.</p>
            <div className="relative max-w-xl mx-auto">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
              <input className="w-full pl-14 pr-6 py-5 bg-surface-container-lowest border-none rounded-full focus:ring-2 focus:ring-primary-fixed shadow-lg text-on-surface font-medium" placeholder="Search for help articles, FAQs..." />
            </div>
          </motion.header>

          {/* Categories Grid */}
          <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {categories.map((cat) => (
              <div key={cat.title} className={`${cat.bg} rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer group`}>
                <span className={`material-symbols-outlined ${cat.fg} text-4xl mb-4`}>{cat.icon}</span>
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{cat.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{cat.desc}</p>
                <span className="text-xs font-bold text-on-surface-variant">{cat.count}</span>
              </div>
            ))}
          </motion.div>

          {/* Popular Questions */}
          <motion.section variants={fadeUp} custom={2} className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-12 shadow-sm mb-20">
            <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">Popular Questions</h2>
            <div className="space-y-4">
              {[
                'How do I apply for an internship on Campus2Career?',
                'What is the AI Resume Analyzer and how does it work?',
                'How can companies post internship opportunities?',
                'What are Skill Lab badges and how do I earn them?',
                'How does the AI Career Assistant personalize recommendations?',
              ].map((q) => (
                <div key={q} className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-colors cursor-pointer group">
                  <span className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">{q}</span>
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Contact CTA */}
          <motion.section variants={fadeUp} custom={3} className="bg-inverse-surface rounded-[2rem] p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 blur-[100px]" />
            <div className="relative z-10">
              <h2 className="font-headline text-3xl font-extrabold text-white mb-4">Still need help?</h2>
              <p className="text-white/70 mb-8">Our support team is available 24/7 to assist you.</p>
              <div className="flex gap-4 justify-center">
                <button className="bg-primary-fixed text-on-primary-fixed px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">Contact Support</button>
                <button className="bg-white/10 text-white border border-white/20 px-8 py-3 rounded-full font-bold hover:bg-white/20 transition-all">Live Chat</button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
