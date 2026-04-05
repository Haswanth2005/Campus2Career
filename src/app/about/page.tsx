'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const timeline = [
  { quarter: 'Q1 2022', title: 'The Blueprint', desc: 'Conceived in a university lab with a vision to end graduate unemployment.', icon: 'rocket_launch', color: 'bg-primary text-white', side: 'left' },
  { quarter: 'Q4 2022', title: 'The Neural Launch', desc: 'Launched our first AI matching engine, successfully connecting 1,000 students to internships.', icon: 'webhook', color: 'bg-secondary text-white', side: 'right' },
  { quarter: 'Q2 2023', title: 'Scale-Up Horizon', desc: 'Expanded to 200+ partner institutions and launched the Skill Lab feature.', icon: 'trending_up', color: 'bg-tertiary text-white', side: 'left' },
  { quarter: 'TODAY', title: 'AI Curator Era', desc: 'Defining the future of work with generative career pathing and automated mentorship.', icon: 'auto_awesome', color: 'bg-primary-container text-primary', side: 'right' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[radial-gradient(circle,#CDB4DB,transparent_70%)] opacity-40 blur-3xl pointer-events-none" />
        <div className="absolute top-96 -right-20 w-[32rem] h-[32rem] bg-[radial-gradient(circle,#A0E9FF,transparent_70%)] opacity-40 blur-3xl pointer-events-none" />

        {/* Hero */}
        <motion.section initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="relative pt-24 pb-32 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container/30 text-on-primary-container rounded-full text-sm font-semibold">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>Our North Star
              </motion.div>
              <motion.h1 variants={fadeUp} custom={1} className="font-headline text-6xl font-extrabold tracking-tight text-on-surface leading-[1.1]">
                Curating the <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Bridge</span> Between Aspirations and Reality.
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} className="text-xl text-on-surface-variant leading-relaxed max-w-xl">
                Campus2Career isn&apos;t just a platform; it&apos;s a digital curator for the next generation of global talent. We leverage AI to align student potential with industry necessity.
              </motion.p>
              <motion.div variants={fadeUp} custom={3} className="flex gap-4">
                <button className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:-translate-y-0.5 transition-all">Join our mission</button>
                <button className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-bold hover:bg-surface-dim transition-all">View impact report</button>
              </motion.div>
            </div>
            <motion.div variants={fadeUp} custom={4} className="relative group">
              <div className="relative z-10 p-8 glass-card rounded-[2.5rem] shadow-2xl border border-white/40 overflow-hidden">
                <img className="w-full h-[400px] object-cover rounded-3xl shadow-inner mb-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAerNBZ9o4VxJ8ciO0f5oCodM6rvjWyDOAILvKjG9Z33JXvHGboGRVHuIRFMFrR8LNo172xMFdYiWc12AK590V7Bi3d1lbNqvCmIAu2G0Q55r2-4C8BoO3iKbJMsI6pttt3KrFB0Y6il2AXKO2DEnNB59N_lZddA5i-39L0O-Tnbn5AH4LYGKKQ_1555qS586yeGw5iEVd30iTgeyPHg43moNJeOmb3CYRkT-wdNOHUt2TGYj5o9qTnNkoHzaxEOm-j6HgYvNWCVEc" alt="About Campus2Career" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/50 p-4 rounded-2xl text-center backdrop-blur-sm"><div className="text-3xl font-extrabold text-primary">500+</div><div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Colleges</div></div>
                  <div className="bg-white/50 p-4 rounded-2xl text-center backdrop-blur-sm"><div className="text-3xl font-extrabold text-secondary">50k+</div><div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Placements</div></div>
                  <div className="bg-white/50 p-4 rounded-2xl text-center backdrop-blur-sm"><div className="text-3xl font-extrabold text-tertiary">98%</div><div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Success</div></div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-secondary-fixed/30 rounded-[2.5rem] -z-10 transition-transform group-hover:translate-x-4 group-hover:translate-y-4" />
            </motion.div>
          </div>
        </motion.section>

        {/* NEP Vision */}
        <section className="bg-surface-container-low py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-6">The NEP 2020 Vision</h2>
                <p className="text-lg text-on-surface-variant">Aligned with the National Education Policy, we are redesigning the skill-acquisition landscape to foster multidisciplinary excellence and practical vocational training.</p>
              </div>
              <span className="text-6xl font-black text-outline-variant/20 tracking-tighter hidden lg:block">FUTURE READY</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: 'psychology', title: 'Holistic Skill Lab', desc: 'Moving beyond rote learning to competency-based assessments that reflect real-world requirements.', bg: 'bg-primary-container', fg: 'text-on-primary-container' },
                { icon: 'groups', title: 'Vocational Integration', desc: 'Seamlessly integrating vocational education into mainstream higher education through immersive internships.', bg: 'bg-secondary-container', fg: 'text-on-secondary-container' },
                { icon: 'auto_awesome', title: 'AI Driven Credits', desc: 'Leveraging generative AI to map skill acquisition to academic bank of credits for a unified career profile.', bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
              ].map((f) => (
                <div key={f.title} className="group">
                  <div className="bg-surface-container-lowest p-8 rounded-3xl h-full flex flex-col hover:shadow-xl transition-all hover:-translate-y-2">
                    <div className={`w-14 h-14 ${f.bg} flex items-center justify-center rounded-2xl mb-8`}><span className={`material-symbols-outlined ${f.fg} text-3xl`}>{f.icon}</span></div>
                    <h3 className="font-headline text-2xl font-bold mb-4">{f.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-32 px-8 max-w-5xl mx-auto">
          <h2 className="font-headline text-4xl font-extrabold text-on-surface text-center mb-24">The Journey So Far</h2>
          <div className="relative space-y-16">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-outline-variant/30 hidden md:block" />
            {timeline.map((t, i) => (
              <div key={t.quarter} className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                {t.side === 'left' && <div className="md:w-[45%] text-right hidden md:block"><div className="text-sm font-bold text-primary mb-2">{t.quarter}</div><h4 className="font-headline text-xl font-bold">{t.title}</h4><p className="text-on-surface-variant">{t.desc}</p></div>}
                {t.side === 'right' && <div className="md:w-[45%] hidden md:block" />}
                <div className={`z-10 w-10 h-10 rounded-full ${t.color} border-4 border-surface shadow-lg flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>{t.icon}</span>
                </div>
                {t.side === 'right' && <div className="md:w-[45%] text-left"><div className="text-sm font-bold text-primary mb-2">{t.quarter}</div><h4 className="font-headline text-xl font-bold">{t.title}</h4><p className="text-on-surface-variant">{t.desc}</p></div>}
                {t.side === 'left' && <div className="md:w-[45%] hidden md:block" />}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-32 px-8">
          <div className="max-w-7xl mx-auto rounded-[3rem] bg-inverse-surface p-12 md:p-24 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blur-[120px]" />
            <h2 className="font-headline text-4xl md:text-6xl font-extrabold text-white mb-8 relative z-10">Ready to Curate Your <span className="text-primary-fixed">Legacy?</span></h2>
            <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto relative z-10">Whether you&apos;re a student looking for a start or a company looking for the best, the future begins here.</p>
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <button className="bg-primary-fixed text-on-primary-fixed px-10 py-5 rounded-full font-bold hover:scale-105 transition-all">I&apos;m a Student</button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold hover:bg-white/20 transition-all">I&apos;m an Employer</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
