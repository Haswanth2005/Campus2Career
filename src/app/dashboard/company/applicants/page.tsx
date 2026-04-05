'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { getApplicationsByCompany, updateApplicationStatus } from '@/services/application-service';
import { getInternshipsByCompany } from '@/services/internship-service';
import type { Application, Internship } from '@/types';

const statusColors: Record<string, string> = { 
  'pending': 'bg-amber-100 text-amber-700', 
  'shortlisted': 'bg-blue-100 text-blue-700', 
  'accepted': 'bg-green-100 text-green-700',
  'rejected': 'bg-red-100 text-red-700',
  'withdrawn': 'bg-slate-100 text-slate-600',
};

const statusLabels: Record<string, string> = {
  'pending': 'New',
  'shortlisted': 'Shortlisted',
  'accepted': 'Accepted',
  'rejected': 'Rejected',
  'withdrawn': 'Withdrawn',
};

export default function ApplicantListPage() {
  const { profile } = useAuthStore();
  const [applications, setApplications] = useState<Application[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [selectedInternship, setSelectedInternship] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const [appsResult, internsResult] = await Promise.all([
          getApplicationsByCompany(profile.id),
          getInternshipsByCompany(profile.id),
        ]);

        if (appsResult.success) setApplications(appsResult.data || []);
        if (internsResult.success) setInternships(internsResult.data || []);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const handleStatusUpdate = async (appId: string, newStatus: Application['status']) => {
    setUpdating(appId);
    try {
      const result = await updateApplicationStatus(appId, newStatus);
      if (result.success) {
        setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
        showToast(`Applicant ${statusLabels[newStatus].toLowerCase()}!`);
      } else {
        showToast('Failed to update status');
      }
    } catch {
      showToast('Failed to update status');
    }
    setUpdating(null);
  };

  const filteredApps = applications.filter(a => {
    if (selectedInternship !== 'all' && a.internship_id !== selectedInternship) return false;
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    return true;
  });

  const getInitials = (name: string | undefined) => {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {toast && <div className="fixed top-6 right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl z-50 font-bold">{toast}</div>}
      
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Applicants</h1>
          <p className="text-on-surface-variant">{filteredApps.length} candidate{filteredApps.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex gap-3">
          <select 
            className="px-4 py-2 bg-white rounded-full text-sm font-bold text-on-surface-variant border border-outline-variant/20 outline-none"
            value={selectedInternship}
            onChange={e => setSelectedInternship(e.target.value)}
          >
            <option value="all">All Internships</option>
            {internships.map(i => (
              <option key={i.id} value={i.id}>{i.title}</option>
            ))}
          </select>
          <select 
            className="px-4 py-2 bg-white rounded-full text-sm font-bold text-on-surface-variant border border-outline-variant/20 outline-none"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">New</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="bg-white rounded-2xl p-6 animate-pulse h-48" />
          ))}
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl">
          <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">person_search</span>
          <h3 className="text-xl font-bold text-on-surface mb-2">No applicants yet</h3>
          <p className="text-on-surface-variant">
            {applications.length === 0 
              ? "Applications will appear here when students apply to your internships."
              : "No applicants match your current filters."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredApps.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  {app.student?.avatar_url ? (
                    <img src={app.student.avatar_url} alt={app.student.full_name || 'Applicant'} className="w-14 h-14 rounded-full object-cover" />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold">
                      {getInitials(app.student?.full_name)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors">
                      {app.student?.full_name || 'Unknown Applicant'}
                    </h3>
                    <p className="text-xs text-on-surface-variant">{app.student?.university || 'No university'}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{app.internship?.title}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[app.status] || 'bg-slate-100 text-slate-600'}`}>
                  {statusLabels[app.status] || app.status}
                </span>
              </div>
              
              {app.student?.skills && app.student.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {app.student.skills.slice(0, 5).map((s) => (
                    <span key={s} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-full">{s}</span>
                  ))}
                </div>
              )}

              {app.cover_letter && (
                <p className="text-sm text-on-surface-variant mb-4 line-clamp-2">{app.cover_letter}</p>
              )}
              
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-400">
                  Applied {new Date(app.applied_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                <div className="flex gap-2">
                  {app.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'shortlisted')}
                        disabled={updating === app.id}
                        className="px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                      >
                        Shortlist
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'rejected')}
                        disabled={updating === app.id}
                        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-red-100 hover:text-red-600 transition-all disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {app.status === 'shortlisted' && (
                    <>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'accepted')}
                        disabled={updating === app.id}
                        className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-bold hover:bg-green-500 hover:text-white transition-all disabled:opacity-50"
                      >
                        Accept
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'rejected')}
                        disabled={updating === app.id}
                        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-red-100 hover:text-red-600 transition-all disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {(app.status === 'accepted' || app.status === 'rejected') && (
                    <button 
                      onClick={() => handleStatusUpdate(app.id, 'pending')}
                      disabled={updating === app.id}
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-200 transition-all disabled:opacity-50"
                    >
                      Reset Status
                    </button>
                  )}
                  {app.student?.resume_url && (
                    <a 
                      href={app.student.resume_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-200 transition-all flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">description</span>
                      Resume
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
