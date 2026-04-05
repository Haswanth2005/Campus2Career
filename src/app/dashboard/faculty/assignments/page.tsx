'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const assignments = [
  { title: 'Weekly Logbook Entry', dueDate: 'Mar 15, 2024', total: 15, submitted: 12, graded: 8, status: 'Active' },
  { title: 'Midterm Evaluation Report', dueDate: 'Mar 8, 2024', total: 15, submitted: 15, graded: 15, status: 'Complete' },
  { title: 'Company Supervisor Feedback', dueDate: 'Mar 1, 2024', total: 15, submitted: 14, graded: 14, status: 'Complete' },
  { title: 'Skills Assessment Quiz', dueDate: 'Feb 22, 2024', total: 15, submitted: 15, graded: 12, status: 'Grading' },
];

export default function AssignmentManagementPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Assignment Management</h1>
              <p className="text-on-surface-variant">Track all assignments, submissions, and grading progress.</p>
            </div>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
              <span className="material-symbols-outlined">add</span>New Assignment
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
              <div className="col-span-4">Assignment</div>
              <div className="col-span-2">Due Date</div>
              <div className="col-span-2">Submissions</div>
              <div className="col-span-2">Grading</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            {assignments.map((a) => (
              <div key={a.title} className="grid grid-cols-12 px-8 py-6 items-center border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors cursor-pointer">
                <div className="col-span-4 font-bold text-on-surface">{a.title}</div>
                <div className="col-span-2 text-sm text-on-surface-variant">{a.dueDate}</div>
                <div className="col-span-2">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${(a.submitted / a.total) * 100}%` }} /></div>
                    <span className="text-xs text-on-surface-variant">{a.submitted}/{a.total}</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-secondary rounded-full" style={{ width: `${(a.graded / a.total) * 100}%` }} /></div>
                    <span className="text-xs text-on-surface-variant">{a.graded}/{a.total}</span>
                  </div>
                </div>
                <div className="col-span-2 text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${a.status === 'Active' ? 'bg-primary-container text-on-primary-container' : a.status === 'Complete' ? 'bg-secondary-container text-on-secondary-container' : 'bg-tertiary-container text-on-tertiary-container'}`}>{a.status}</span>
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
