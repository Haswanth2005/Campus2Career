'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { createInternship } from '@/services/internship-service';

export default function PostInternshipPage() {
  const router = useRouter();
  const { profile } = useAuthStore();
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({
    title: '',
    location: '',
    type: 'remote' as 'remote' | 'onsite' | 'hybrid',
    stipend_min: '',
    stipend_max: '',
    duration_months: '',
    description: '',
    skills_required: '',
    requirements: '',
    application_deadline: '',
    start_date: '',
  });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleSubmit = async (status: 'active' | 'draft') => {
    if (!form.title || !form.description) {
      showToast('Please fill in the title and description.');
      return;
    }
    
    if (!profile?.id) {
      showToast('You must be logged in to post internships.');
      return;
    }
    
    setSaving(true);

    try {
      const payload = {
        company_id: profile.id,
        title: form.title,
        description: form.description,
        location: form.location || undefined,
        type: form.type,
        stipend_min: form.stipend_min ? parseInt(form.stipend_min) : undefined,
        stipend_max: form.stipend_max ? parseInt(form.stipend_max) : undefined,
        duration_months: form.duration_months ? parseInt(form.duration_months) : 3,
        skills_required: form.skills_required ? form.skills_required.split(',').map(s => s.trim()).filter(Boolean) : [],
        requirements: form.requirements ? form.requirements.split('\n').map(s => s.trim()).filter(Boolean) : [],
        application_deadline: form.application_deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        start_date: form.start_date || new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        status,
      };

      const result = await createInternship(payload);
      
      if (result.success) {
        setToast(status === 'active' ? '🎉 Internship published!' : '💾 Saved as draft');
        setTimeout(() => {
          router.push('/dashboard/company');
        }, 1500);
      } else {
        throw new Error(result.error || 'Failed to create internship');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to save. Please try again.');
    }
    setSaving(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {toast && <div className="fixed top-6 right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl z-50 font-bold">{toast}</div>}

      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Post New Internship</h1>
        <p className="text-on-surface-variant text-lg mb-10">Create a compelling listing to attract top-tier student talent.</p>

        <form className="space-y-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-sm" onSubmit={e => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Internship Title *</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="e.g. Product Design Intern" value={form.title} onChange={e => set('title', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Work Type</label>
              <select className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none appearance-none" value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="remote">Remote</option>
                <option value="onsite">On-site</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Location</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="e.g. San Francisco, CA or Remote" value={form.location} onChange={e => set('location', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Stipend Min ($/mo)</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="number" placeholder="3000" value={form.stipend_min} onChange={e => set('stipend_min', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Stipend Max ($/mo)</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="number" placeholder="5000" value={form.stipend_max} onChange={e => set('stipend_max', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Duration (months)</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="number" placeholder="3" value={form.duration_months} onChange={e => set('duration_months', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Application Deadline</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="date" value={form.application_deadline} onChange={e => set('application_deadline', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Start Date</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" type="date" value={form.start_date} onChange={e => set('start_date', e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Job Description *</label>
            <textarea className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none resize-none" rows={6} placeholder="Describe the role, responsibilities, and what the intern will learn..." value={form.description} onChange={e => set('description', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Requirements (one per line)</label>
            <textarea className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none resize-none" rows={4} placeholder="e.g.&#10;Currently enrolled in a CS program&#10;Strong communication skills&#10;Available for 20+ hours/week" value={form.requirements} onChange={e => set('requirements', e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Required Skills (comma separated)</label>
            <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="e.g. Figma, UX Research, Prototyping" value={form.skills_required} onChange={e => set('skills_required', e.target.value)} />
          </div>

          <div className="flex gap-4 justify-end pt-4">
            <button className="px-8 py-3 text-on-surface-variant font-bold hover:text-on-surface transition-colors disabled:opacity-60" type="button" disabled={saving} onClick={() => handleSubmit('draft')}>
              {saving ? 'Saving...' : 'Save as Draft'}
            </button>
            <button className="px-10 py-4 bg-primary text-on-primary rounded-full font-bold shadow-xl shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-60" type="button" disabled={saving} onClick={() => handleSubmit('active')}>
              {saving ? 'Publishing...' : 'Publish Internship'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
