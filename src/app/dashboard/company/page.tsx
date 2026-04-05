'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const postings = [
  { title: 'UX/UI Design Intern', dept: 'Creative', posted: '4 days ago • Remote', icon: 'design_services', iconBg: 'bg-primary-container/30 text-primary', applicants: '42+', status: 'ACTIVE' },
  { title: 'Frontend Engineer (React)', dept: 'Engineering', posted: '1 week ago • Hybrid', icon: 'terminal', iconBg: 'bg-tertiary-container/30 text-tertiary', applicants: '58+', status: 'ACTIVE' },
  { title: 'Growth Marketing Associate', dept: 'Marketing', posted: '2 weeks ago • San Francisco', icon: 'insights', iconBg: 'bg-primary-container/30 text-primary', applicants: '24+', status: 'ACTIVE' },
];

export default function CompanyDashboardPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-10">
        <motion.header initial="hidden" animate="visible" variants={fadeUp} custom={0} className="mb-12">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-on-background mb-2">Talent Overview</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">Curating your next generation of leaders. Manage your postings and track applicant progress from one centralized hub.</p>
        </motion.header>

        {/* Stats */}
        <motion.section initial="hidden" animate="visible" variants={fadeUp} custom={1} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
            <div className="flex flex-col gap-1 relative z-10">
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">Live Now</span>
              <h3 className="text-4xl font-headline font-extrabold text-on-background">3</h3>
              <p className="text-on-surface-variant font-medium">Active Internships</p>
            </div>
            <div className="mt-6 flex items-center text-secondary text-sm font-semibold">
              <span className="material-symbols-outlined mr-1">trending_up</span><span>+2 since last month</span>
            </div>
          </div>
          <div className="bg-primary-container p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
            <div className="flex flex-col gap-1 relative z-10">
              <span className="text-sm font-semibold text-on-primary-container uppercase tracking-widest opacity-80">Database Growth</span>
              <h3 className="text-4xl font-headline font-extrabold text-on-primary-container">124</h3>
              <p className="text-on-primary-container font-medium">Total Applicants</p>
            </div>
            <div className="mt-6 flex items-center text-on-primary-container text-sm font-semibold">
              <span className="material-symbols-outlined mr-1">groups</span><span>High quality candidates</span>
            </div>
          </div>
          <div className="bg-tertiary-container p-8 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/30 rounded-full blur-2xl" />
            <div className="flex flex-col gap-1 relative z-10">
              <span className="text-sm font-semibold text-on-tertiary-container uppercase tracking-widest">Action Required</span>
              <h3 className="text-4xl font-headline font-extrabold text-on-tertiary-container">12</h3>
              <p className="text-on-tertiary-container font-medium">Pending Reviews</p>
            </div>
            <div className="mt-6 flex items-center text-on-tertiary-container text-sm font-semibold">
              <span className="material-symbols-outlined mr-1">clock_loader_40</span><span>Avg. 2 days response time</span>
            </div>
          </div>
        </motion.section>

        {/* Active Postings Table */}
        <motion.section initial="hidden" animate="visible" variants={fadeUp} custom={2} className="bg-surface-container-low rounded-xl p-1 overflow-hidden mb-16">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm">
            <div className="px-8 py-6 flex justify-between items-center bg-white/50 backdrop-blur-md rounded-t-xl border-b border-surface-container">
              <h2 className="font-headline text-xl font-bold text-on-surface">Active Postings</h2>
              <div className="flex gap-4">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                  <input className="pl-10 pr-4 py-2 rounded-full border-none bg-surface ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-fixed text-sm w-64 transition-all" placeholder="Search postings..." type="text" />
                </div>
                <button className="p-2 rounded-lg hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
              </div>
            </div>
            {/* Table Header */}
            <div className="grid grid-cols-12 px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest bg-surface/50">
              <div className="col-span-5">Internship Role</div>
              <div className="col-span-2">Department</div>
              <div className="col-span-2">Applicants</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>
            {/* Rows */}
            {postings.map((p) => (
              <div key={p.title} className="grid grid-cols-12 px-8 py-6 items-center hover:bg-surface-container-low/40 transition-all cursor-pointer group border-b border-surface-container/30 last:border-0">
                <div className="col-span-5 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${p.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{p.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-background text-base">{p.title}</h4>
                    <p className="text-xs text-on-surface-variant">{p.posted}</p>
                  </div>
                </div>
                <div className="col-span-2"><span className="text-sm font-medium text-on-surface">{p.dept}</span></div>
                <div className="col-span-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center text-[10px] font-bold text-on-secondary-container">{p.applicants}</div>
                </div>
                <div className="col-span-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">{p.status}</span>
                </div>
                <div className="col-span-1 flex justify-end gap-2">
                  <button className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all"><span className="material-symbols-outlined">visibility</span></button>
                  <button className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all"><span className="material-symbols-outlined">edit</span></button>
                </div>
              </div>
            ))}
            <div className="px-8 py-6 flex justify-between items-center text-sm font-medium text-on-surface-variant border-t border-surface-container/30">
              <span>Showing 3 of 3 active listings</span>
              <button className="text-primary hover:underline font-bold">View Closed Listings →</button>
            </div>
          </div>
        </motion.section>

        {/* AI + Tips */}
        <motion.section initial="hidden" animate="visible" variants={fadeUp} custom={3} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-surface-container-low rounded-2xl p-8 flex flex-col justify-between border border-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
                <h3 className="font-headline text-xl font-bold text-on-background">AI Candidate Scout</h3>
              </div>
              <p className="text-on-surface-variant mb-8 leading-relaxed">Our AI has identified 8 students from partner universities that match your UX/UI role requirements exactly. Would you like to invite them to apply?</p>
              <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-headline font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                <span>Review Top Matches</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-gradient-to-br from-primary-fixed to-tertiary-fixed blur-3xl opacity-40" />
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="font-headline text-2xl font-bold text-on-background">Quick Tips</h3>
            <div className="flex gap-4 p-5 bg-surface-container-lowest rounded-xl border border-outline-variant/5 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined">tips_and_updates</span>
              </div>
              <p className="text-sm text-on-surface-variant">Applications usually spike on Tuesday afternoons. Consider posting new roles then for maximum visibility.</p>
            </div>
            <div className="flex gap-4 p-5 bg-surface-container-lowest rounded-xl border border-outline-variant/5 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-tertiary-container/30 flex items-center justify-center text-tertiary shrink-0">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <p className="text-sm text-on-surface-variant">Add more specific technical keywords to your Engineering role to attract verified Skill Lab graduates.</p>
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  );
}
