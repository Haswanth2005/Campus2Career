'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function AssignTasksPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Assign Tasks</h1>
          <p className="text-on-surface-variant text-lg mb-10">Create and distribute evaluation tasks to your students.</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Task Form */}
            <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm">
              <h2 className="font-headline text-xl font-bold mb-6">New Task</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Task Title</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="e.g. Weekly Progress Report" /></div>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Description</label><textarea className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none resize-none" rows={4} placeholder="Describe what students need to submit..." /></div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Due Date</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="date" /></div>
                  <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Points</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="100" type="number" /></div>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Assign To</label><select className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none appearance-none"><option>All Students</option><option>Computer Science</option><option>Data Science</option><option>BBA</option></select></div>
                <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-full shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">Assign Task</button>
              </form>
            </div>

            {/* Recent Tasks */}
            <div className="space-y-4">
              <h3 className="font-headline text-lg font-bold">Recent Tasks</h3>
              {[
                { title: 'Weekly Logbook Entry', due: 'Mar 15', submissions: '12/15', status: 'Active' },
                { title: 'Midterm Report', due: 'Mar 8', submissions: '15/15', status: 'Complete' },
                { title: 'Company Feedback Form', due: 'Mar 1', submissions: '14/15', status: 'Complete' },
              ].map((t) => (
                <div key={t.title} className="bg-white rounded-xl p-5 shadow-sm">
                  <h4 className="font-bold text-sm text-on-surface mb-1">{t.title}</h4>
                  <p className="text-xs text-on-surface-variant mb-3">Due: {t.due}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-on-surface-variant">{t.submissions} submitted</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${t.status === 'Active' ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-on-secondary-container'}`}>{t.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
