'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import supabase from '@/lib/supabase';
import { useAuthStore } from '@/store/auth-store';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
};

type Entry = {
  id: string;
  date: string;
  title: string;
  description: string;
  hours_worked: number;
  skills_learned: string[];
};

const SEED_ENTRIES: Entry[] = [
  { id: 'seed-1', date: new Date().toISOString().split('T')[0], title: 'Onboarding & Setup', description: 'Set up local environment, met the team, reviewed codebase structure. Learned about the company\'s design system.', hours_worked: 6, skills_learned: ['Git', 'Figma', 'Team workflows'] },
  { id: 'seed-2', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], title: 'First Component Build', description: 'Built the navigation component from scratch using the design system. Got feedback from senior engineer.', hours_worked: 7.5, skills_learned: ['React', 'TypeScript', 'CSS Modules'] },
];

const blankForm = { date: new Date().toISOString().split('T')[0], title: '', description: '', hours_worked: 8, skills_learned: '' };

export default function LogbookPage() {
  const { firebaseUser } = useAuthStore();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(blankForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [studentId, setStudentId] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };
  const setF = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (!firebaseUser) { setEntries(SEED_ENTRIES); setLoading(false); return; }
      try {
        const { data: userRow } = await supabase.from('users').select('id').eq('firebase_uid', firebaseUser.uid).single();
        if (!userRow) { setEntries(SEED_ENTRIES); setLoading(false); return; }
        setStudentId(userRow.id);
        const { data } = await supabase.from('logbook_entries').select('*').eq('student_id', userRow.id).order('date', { ascending: false });
        setEntries(data && data.length > 0 ? (data as Entry[]) : SEED_ENTRIES);
      } catch { setEntries(SEED_ENTRIES); }
      setLoading(false);
    };
    load();
  }, [firebaseUser]);

  const openNew = () => { setForm(blankForm); setEditId(null); setShowModal(true); };
  const openEdit = (e: Entry) => {
    setForm({ date: e.date, title: e.title, description: e.description, hours_worked: e.hours_worked, skills_learned: e.skills_learned?.join(', ') || '' });
    setEditId(e.id);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.date) { showToast('Title and date are required.'); return; }
    setSaving(true);
    const parsed = { ...form, hours_worked: Number(form.hours_worked), skills_learned: form.skills_learned ? form.skills_learned.split(',').map(s => s.trim()).filter(Boolean) : [] };

    try {
      if (!studentId || editId?.startsWith('seed-')) {
        // Local-only update for seed entries or no DB
        if (editId) {
          setEntries(prev => prev.map(e => e.id === editId ? { ...e, ...parsed } : e));
        } else {
          setEntries(prev => [{ ...parsed, id: `local-${Date.now()}` }, ...prev]);
        }
        showToast(editId ? 'Entry updated! ✓' : 'Entry added! ✓');
      } else if (editId) {
        const { data, error } = await supabase.from('logbook_entries').update(parsed).eq('id', editId).select().single();
        if (error) throw error;
        setEntries(prev => prev.map(e => e.id === editId ? data as Entry : e));
        showToast('Entry updated! ✓');
      } else {
        const { data, error } = await supabase.from('logbook_entries').insert({ ...parsed, student_id: studentId }).select().single();
        if (error) throw error;
        setEntries(prev => [data as Entry, ...prev]);
        showToast('Entry added! ✓');
      }
      setShowModal(false);
    } catch (err) { console.error(err); showToast('Failed to save. Try again.'); }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    try {
      if (!id.startsWith('seed-') && !id.startsWith('local-') && studentId) {
        await supabase.from('logbook_entries').delete().eq('id', id);
      }
      setEntries(prev => prev.filter(e => e.id !== id));
      showToast('Entry deleted');
    } catch { showToast('Failed to delete.'); }
  };

  const totalHours = entries.reduce((s, e) => s + (e.hours_worked || 0), 0);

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
      <motion.div variants={fadeUp} custom={1} className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Entries', value: entries.length },
          { label: 'Hours Logged', value: totalHours.toFixed(1) },
          { label: 'Days Active', value: new Set(entries.map(e => e.date)).size },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 text-center shadow-sm">
            <p className="text-3xl font-bold text-on-surface">{s.value}</p>
            <p className="text-xs text-on-surface-variant font-medium mt-1">{s.label}</p>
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
              {entry.skills_learned?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {entry.skills_learned.map(s => <span key={s} className="px-2 py-0.5 bg-secondary-container/30 text-secondary text-xs font-bold rounded-full">{s}</span>)}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
