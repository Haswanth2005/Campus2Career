'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { 
  createLogbookEntry, 
  getLogbookByStudent, 
  updateLogbookEntry, 
  deleteLogbookEntry,
  getLogbookStats 
} from '@/services/logbook-service';
import type { LogbookEntry } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
};

const blankForm = { date: new Date().toISOString().split('T')[0], title: '', description: '', hours_worked: 8, skills_learned: '' };

export default function LogbookPage() {
  const { profile } = useAuthStore();
  const [entries, setEntries] = useState<LogbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(blankForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [stats, setStats] = useState({ totalEntries: 0, totalHours: 0, skillsLearned: [] as string[], currentStreak: 0 });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };
  const setF = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const [entriesResult, statsResult] = await Promise.all([
          getLogbookByStudent(profile.id, 1, 20),
          getLogbookStats(profile.id),
        ]);

        setEntries(entriesResult.data);
        setHasMore(entriesResult.page < entriesResult.total_pages);
        setStats(statsResult);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const loadMore = async () => {
    if (!profile?.id || !hasMore) return;
    const nextPage = page + 1;
    const result = await getLogbookByStudent(profile.id, nextPage, 20);
    setEntries(prev => [...prev, ...result.data]);
    setPage(nextPage);
    setHasMore(result.page < result.total_pages);
  };

  const openNew = () => { setForm(blankForm); setEditId(null); setShowModal(true); };
  const openEdit = (e: LogbookEntry) => {
    setForm({ 
      date: e.date, 
      title: e.title, 
      description: e.description || '', 
      hours_worked: e.hours_worked, 
      skills_learned: e.skills_learned?.join(', ') || '' 
    });
    setEditId(e.id);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.date) { showToast('Title and date are required.'); return; }
    if (!profile?.id) { showToast('Please log in to save entries.'); return; }
    
    setSaving(true);
    const parsed = { 
      date: form.date,
      title: form.title,
      description: form.description,
      hours_worked: Number(form.hours_worked), 
      skills_learned: form.skills_learned ? form.skills_learned.split(',').map(s => s.trim()).filter(Boolean) : [] 
    };

    try {
      if (editId) {
        const result = await updateLogbookEntry(editId, parsed);
        if (result.success && result.data) {
          setEntries(prev => prev.map(e => e.id === editId ? result.data! : e));
          showToast('Entry updated! ✓');
        } else {
          throw new Error(result.error || 'Failed to update');
        }
      } else {
        const result = await createLogbookEntry({
          ...parsed,
          student_id: profile.id,
        });
        if (result.success && result.data) {
          setEntries(prev => [result.data!, ...prev]);
          setStats(prev => ({
            ...prev,
            totalEntries: prev.totalEntries + 1,
            totalHours: prev.totalHours + parsed.hours_worked,
          }));
          showToast('Entry added! ✓');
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

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    try {
      const result = await deleteLogbookEntry(id);
      if (result.success) {
        const deletedEntry = entries.find(e => e.id === id);
        setEntries(prev => prev.filter(e => e.id !== id));
        if (deletedEntry) {
          setStats(prev => ({
            ...prev,
            totalEntries: Math.max(0, prev.totalEntries - 1),
            totalHours: Math.max(0, prev.totalHours - (deletedEntry.hours_worked || 0)),
          }));
        }
        showToast('Entry deleted');
      } else {
        throw new Error(result.error || 'Failed to delete');
      }
    } catch { showToast('Failed to delete.'); }
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }}>
      {toast && <div className="fixed top-6 right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl z-50 font-bold">{toast}</div>}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="font-headline text-2xl font-bold mb-6">{editId ? 'Edit Entry' : 'New Logbook Entry'}</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Date</label>
                  <input type="date" className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" value={form.date} onChange={e => setF('date', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Title *</label>
                  <input className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" placeholder="What did you work on?" value={form.title} onChange={e => setF('title', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Description</label>
                  <textarea className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed resize-none" rows={4} placeholder="Describe what you did, what you learned, challenges faced..." value={form.description} onChange={e => setF('description', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Hours Worked</label>
                  <input type="number" min="0.5" max="24" step="0.5" className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" value={form.hours_worked} onChange={e => setF('hours_worked', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 block">Skills Learned (comma separated)</label>
                  <input className="w-full bg-surface-container-low rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-fixed" placeholder="React, TypeScript, Design Systems..." value={form.skills_learned} onChange={e => setF('skills_learned', e.target.value)} />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 border border-outline-variant rounded-full font-bold text-sm hover:bg-slate-50 transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-3 bg-primary text-white rounded-full font-bold text-sm disabled:opacity-60">
                  {saving ? 'Saving...' : editId ? 'Update Entry' : 'Add Entry'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div variants={fadeUp} custom={0} className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Internship Logbook</h1>
          <p className="text-on-surface-variant text-lg">Document your daily progress and learnings.</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">
          <span className="material-symbols-outlined">add</span>New Entry
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Entries', value: stats.totalEntries, icon: 'menu_book' },
          { label: 'Hours Logged', value: stats.totalHours.toFixed(1), icon: 'schedule' },
          { label: 'Skills Learned', value: stats.skillsLearned.length, icon: 'psychology' },
          { label: 'Day Streak', value: stats.currentStreak, icon: 'local_fire_department' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl text-primary">{s.icon}</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-on-surface">{s.value}</p>
              <p className="text-xs text-on-surface-variant font-medium">{s.label}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Entries */}
      {loading ? (
        <div className="space-y-4">{[1, 2, 3].map(n => <div key={n} className="bg-white rounded-2xl p-6 animate-pulse h-28" />)}</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-2xl">
          <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">menu_book</span>
          <h3 className="text-xl font-bold text-on-surface mb-2">No entries yet</h3>
          <p className="text-on-surface-variant mb-6">Start documenting your internship journey.</p>
          <button onClick={openNew} className="bg-primary text-white px-6 py-3 rounded-full font-bold">Add First Entry</button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, i) => (
            <motion.div key={entry.id} variants={fadeUp} custom={i + 2} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-bold text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full">
                      {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="text-xs font-bold text-primary bg-primary-container/20 px-3 py-1 rounded-full">{entry.hours_worked}h</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface">{entry.title}</h3>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(entry)} className="p-2 hover:bg-surface-container-low rounded-xl transition-colors">
                    <span className="material-symbols-outlined text-sm text-on-surface-variant">edit</span>
                  </button>
                  <button onClick={() => handleDelete(entry.id)} className="p-2 hover:bg-error-container/20 rounded-xl transition-colors">
                    <span className="material-symbols-outlined text-sm text-error">delete</span>
                  </button>
                </div>
              </div>
              {entry.description && <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{entry.description}</p>}
              {entry.skills_learned && entry.skills_learned.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {entry.skills_learned.map(s => <span key={s} className="px-2 py-0.5 bg-secondary-container/30 text-secondary text-xs font-bold rounded-full">{s}</span>)}
                </div>
              )}
            </motion.div>
          ))}
          
          {hasMore && (
            <button
              onClick={loadMore}
              className="w-full py-4 text-primary font-bold hover:bg-primary-container/10 rounded-2xl transition-colors"
            >
              Load More Entries
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
