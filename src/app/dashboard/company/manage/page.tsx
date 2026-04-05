'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const internships = [
  { title: 'UX/UI Design Intern', dept: 'Creative', status: 'Active', statusColor: 'bg-secondary-container text-on-secondary-container', applicants: 42, views: 1250, daysLeft: 12 },
  { title: 'Frontend Engineer (React)', dept: 'Engineering', status: 'Active', statusColor: 'bg-secondary-container text-on-secondary-container', applicants: 58, views: 2100, daysLeft: 8 },
  { title: 'Growth Marketing Associate', dept: 'Marketing', status: 'Paused', statusColor: 'bg-tertiary-container text-on-tertiary-container', applicants: 24, views: 890, daysLeft: 20 },
  { title: 'Data Science Intern', dept: 'Analytics', status: 'Closed', statusColor: 'bg-surface-container text-on-surface-variant', applicants: 67, views: 3400, daysLeft: 0 },
];

export default function ManageInternshipsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-8 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Manage Internships</h1>
              <p className="text-on-surface-variant">View, edit, and manage all your internship postings.</p>
            </div>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
              <span className="material-symbols-outlined">add</span>New Posting
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
              <div className="col-span-4">Position</div>
              <div className="col-span-2">Applicants</div>
              <div className="col-span-2">Views</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            {internships.map((item) => (
              <div key={item.title} className="grid grid-cols-12 px-8 py-6 items-center border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                <div className="col-span-4">
                  <h4 className="font-bold text-on-surface">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant">{item.dept} • {item.daysLeft > 0 ? `${item.daysLeft} days left` : 'Expired'}</p>
                </div>
                <div className="col-span-2"><span className="text-lg font-bold text-on-surface">{item.applicants}</span></div>
                <div className="col-span-2"><span className="text-sm text-on-surface-variant">{item.views.toLocaleString()}</span></div>
                <div className="col-span-2"><span className={`px-3 py-1 rounded-full text-xs font-bold ${item.statusColor}`}>{item.status}</span></div>
                <div className="col-span-2 flex justify-end gap-2">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary-container transition-all"><span className="material-symbols-outlined">edit</span></button>
                  <button className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary-container transition-all"><span className="material-symbols-outlined">visibility</span></button>
                  <button className="p-2 rounded-lg text-slate-400 hover:text-error hover:bg-error-container/20 transition-all"><span className="material-symbols-outlined">delete</span></button>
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
