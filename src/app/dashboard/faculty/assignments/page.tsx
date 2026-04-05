'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { 
  getAssignmentsByFaculty, 
  createAssignment, 
  updateAssignment,
  getSubmissionsByAssignment 
} from '@/services/assignment-service';
import type { Assignment, Submission } from '@/types';

export default function AssignmentManagementPage() {
  const { profile } = useAuthStore();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    due_date: '',
    max_score: '100',
  });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };
  const setF = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const result = await getAssignmentsByFaculty(profile.id);
        if (result.success) {
          setAssignments(result.data || []);
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const openNew = () => {
    setForm({ title: '', description: '', due_date: '', max_score: '100' });
    setSelectedAssignment(null);
    setShowModal(true);
  };

  const openEdit = (a: Assignment) => {
    setForm({
      title: a.title,
      description: a.description || '',
      due_date: a.due_date.split('T')[0],
      max_score: a.max_score?.toString() || '100',
    });
    setSelectedAssignment(a);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.due_date) {
      showToast('Title and due date are required.');
      return;
    }
    if (!profile?.id) {
      showToast('You must be logged in.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description || '',
        due_date: form.due_date,
        max_score: parseInt(form.max_score) || 100,
        faculty_id: profile.id,
        status: 'active' as const,
      };

      if (selectedAssignment) {
        const result = await updateAssignment(selectedAssignment.id, payload);
        if (result.success && result.data) {
          setAssignments(prev => prev.map(a => a.id === selectedAssignment.id ? result.data! : a));
          showToast('Assignment updated! ✓');
        } else {
          throw new Error(result.error || 'Failed to update');
        }
      } else {
        const result = await createAssignment(payload);
        if (result.success && result.data) {
          setAssignments(prev => [result.data!, ...prev]);
          showToast('Assignment created! ✓');
        } else {
          throw new Error(result.error || 'Failed to create');
        }
      }
      setShowModal(false);
    } catch (err) {
      console.error(err);
      showToast('Failed to save. Try again.');
    }
    setSaving(false);
  };

  const viewSubmissions = async (assignment: Assignment) => {
    try {
      const result = await getSubmissionsByAssignment(assignment.id);
      if (result.success) {
        setSubmissions(result.data || []);
        setSelectedAssignment(assignment);
        setShowSubmissions(true);
      }
    } catch (e) {
      console.error(e);
      showToast('Failed to load submissions');
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-primary-container text-on-primary-container';
    if (status === 'completed') return 'bg-secondary-container text-on-secondary-container';
    return 'bg-tertiary-container text-on-tertiary-container';
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {toast && <div className="fixed top-6 right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl z-50 font-bold">{toast}</div>}

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl">
              <h2 className="font-headline text-2xl font-bold mb-6">{selectedAssignment ? 'Edit Assignment' : 'New Assignment'}</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Title *</label>
                  <input className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" placeholder="e.g. Weekly Progress Report" value={form.title} onChange={e => setF('title', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Description</label>
                  <textarea className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed resize-none" rows={4} placeholder="Describe what students need to submit..." value={form.description} onChange={e => setF('description', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Due Date *</label>
                    <input type="date" className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" value={form.due_date} onChange={e => setF('due_date', e.target.value)} />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Max Score</label>
                    <input type="number" className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" value={form.max_score} onChange={e => setF('max_score', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 border border-outline-variant rounded-full font-bold text-sm hover:bg-slate-50 transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-3 bg-primary text-white rounded-full font-bold text-sm disabled:opacity-60">
                  {saving ? 'Saving...' : selectedAssignment ? 'Update' : 'Create Assignment'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Submissions Modal */}
      <AnimatePresence>
        {showSubmissions && selectedAssignment && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-[2rem] p-8 max-w-2xl w-full shadow-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="font-headline text-2xl font-bold">{selectedAssignment.title}</h2>
                  <p className="text-on-surface-variant text-sm">{submissions.length} submission(s)</p>
                </div>
                <button onClick={() => setShowSubmissions(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              
              {submissions.length === 0 ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">inbox</span>
                  <p className="text-on-surface-variant">No submissions yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map(sub => (
                    <div key={sub.id} className="p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-bold text-on-surface">{sub.student?.full_name || 'Student'}</p>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${sub.grade ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {sub.grade ? `Score: ${sub.grade}/${selectedAssignment.max_score}` : 'Pending Review'}
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant">{sub.content || 'No content'}</p>
                      {sub.file_url && (
                        <a href={sub.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-2 hover:underline">
                          <span className="material-symbols-outlined text-sm">attachment</span>
                          View Attachment
                        </a>
                      )}
                      <p className="text-xs text-slate-400 mt-2">Submitted {new Date(sub.submitted_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Assignment Management</h1>
          <p className="text-on-surface-variant">Track all assignments, submissions, and grading progress.</p>
        </div>
        <button onClick={openNew} className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>New Assignment
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 animate-pulse">
          <div className="h-8 bg-slate-100 rounded w-1/3 mb-4" />
          <div className="h-20 bg-slate-100 rounded" />
        </div>
      ) : assignments.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm text-center py-20">
          <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">assignment</span>
          <h3 className="text-xl font-bold text-on-surface mb-2">No assignments yet</h3>
          <p className="text-on-surface-variant mb-6">Create your first assignment to get started.</p>
          <button onClick={openNew} className="bg-primary text-white px-6 py-3 rounded-full font-bold">Create Assignment</button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
            <div className="col-span-4">Assignment</div>
            <div className="col-span-2">Due Date</div>
            <div className="col-span-2">Max Score</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          {assignments.map((a) => (
            <div key={a.id} className="grid grid-cols-12 px-8 py-6 items-center border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors">
              <div className="col-span-4">
                <h4 className="font-bold text-on-surface">{a.title}</h4>
                {a.description && <p className="text-xs text-on-surface-variant line-clamp-1">{a.description}</p>}
              </div>
              <div className="col-span-2 text-sm text-on-surface-variant">
                {new Date(a.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              <div className="col-span-2 text-sm font-medium text-on-surface">{a.max_score || 100}</div>
              <div className="col-span-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(a.status)}`}>
                  {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-2">
                <button onClick={() => viewSubmissions(a)} className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
                <button onClick={() => openEdit(a)} className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-container transition-all">
                  <span className="material-symbols-outlined">edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
