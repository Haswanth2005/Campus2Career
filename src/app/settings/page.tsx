'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';
import supabase from '@/lib/supabase';
import { useAuthStore } from '@/store/auth-store';

const tabs = ['Profile Details', 'Security & Login', 'Notifications', 'Subscription'];

export default function SettingsPage() {
  const { firebaseUser, profile, setProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState(0);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    bio: '',
    university: '',
    degree: '',
    graduation_year: '',
    phone: '',
  });

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || '',
        email: profile.email || firebaseUser?.email || '',
        bio: profile.bio || '',
        university: profile.university || '',
        degree: profile.degree || '',
        graduation_year: profile.graduation_year?.toString() || '',
        phone: profile.phone || '',
      });
    } else if (firebaseUser) {
      setForm(f => ({ ...f, email: firebaseUser.email || '', full_name: firebaseUser.displayName || '' }));
    }
  }, [profile, firebaseUser]);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!firebaseUser) return;
    setSaving(true);
    try {
      const updates = {
        full_name: form.full_name,
        bio: form.bio,
        university: form.university,
        degree: form.degree,
        graduation_year: form.graduation_year ? parseInt(form.graduation_year) : null,
        phone: form.phone,
      };
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('firebase_uid', firebaseUser.uid)
        .select()
        .single();
      if (error) throw error;
      if (data) setProfile(data);
      setToast('Profile saved successfully! ✓');
    } catch (err) {
      console.error(err);
      setToast('Failed to save. Please try again.');
    }
    setSaving(false);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <DashboardTopBar />

        {toast && (
          <div className={`fixed top-6 right-6 px-6 py-3 rounded-2xl shadow-xl z-50 font-bold text-white ${toast.includes('Failed') ? 'bg-error' : 'bg-primary'}`}>{toast}</div>
        )}

        <section className="max-w-6xl mx-auto px-8 py-12">
          <div className="mb-12">
            <h1 className="text-5xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Settings</h1>
            <p className="text-on-surface-variant text-lg">Curate your professional identity and workspace preferences.</p>
          </div>
          <div className="flex flex-col lg:flex-row gap-12">
            <nav className="w-full lg:w-64 flex flex-row lg:flex-col gap-1 overflow-x-auto pb-4 lg:pb-0">
              {tabs.map((tab, i) => (
                <button key={tab} onClick={() => setActiveTab(i)} className={`whitespace-nowrap px-6 py-3 rounded-xl text-left font-semibold transition-all ${activeTab === i ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>{tab}</button>
              ))}
            </nav>

            <div className="flex-1 space-y-12">
              {activeTab === 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-10 shadow-sm">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center text-4xl font-bold text-primary">
                        {(form.full_name || 'U').charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-on-surface">{form.full_name || 'Your Name'}</h2>
                      <p className="text-on-surface-variant">{form.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Full Name</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" value={form.full_name} onChange={e => set('full_name', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Email (read-only)</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 outline-none opacity-60" value={form.email} readOnly />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Bio</label>
                      <textarea className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none resize-none" rows={4} placeholder="Tell employers about yourself..." value={form.bio} onChange={e => set('bio', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">University</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="Stanford University" value={form.university} onChange={e => set('university', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Degree</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="B.S. Computer Science" value={form.degree} onChange={e => set('degree', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Graduation Year</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none appearance-none" value={form.graduation_year} onChange={e => set('graduation_year', e.target.value)}>
                        <option value="">Select year</option>
                        {[2024, 2025, 2026, 2027, 2028].map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Phone</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => set('phone', e.target.value)} />
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-4 pt-8 border-t mt-8">
                    <button onClick={() => setForm({ full_name: profile?.full_name || '', email: profile?.email || '', bio: profile?.bio || '', university: profile?.university || '', degree: profile?.degree || '', graduation_year: profile?.graduation_year?.toString() || '', phone: profile?.phone || '' })} className="px-8 py-3 text-on-surface-variant font-bold hover:text-on-surface transition-colors">Discard</button>
                    <button onClick={handleSave} disabled={saving} className="px-10 py-4 bg-primary text-on-primary rounded-full font-bold shadow-xl shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60">
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 1 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm space-y-6">
                  <h2 className="font-bold text-xl text-on-surface">Security Settings</h2>
                  <div className="bg-surface-container-low p-6 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="font-bold text-on-surface">Connected Email</p>
                      <p className="text-sm text-on-surface-variant">{firebaseUser?.email}</p>
                    </div>
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full">Verified</span>
                  </div>
                  <div className="bg-primary-container/10 p-6 rounded-2xl">
                    <p className="font-bold text-on-surface mb-1">Two-Factor Authentication</p>
                    <p className="text-sm text-on-surface-variant">Manage 2FA through your Firebase account settings.</p>
                  </div>
                </motion.div>
              )}

              {activeTab === 2 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm space-y-6">
                  <h2 className="font-bold text-xl text-on-surface">Notification Preferences</h2>
                  {[
                    { label: 'New internship matches', desc: 'Get notified when AI finds internships matching your profile' },
                    { label: 'Application updates', desc: 'Status changes on your applications' },
                    { label: 'Mentorship messages', desc: 'Messages from your mentors' },
                    { label: 'Assignment reminders', desc: 'Faculty assignment due date alerts' },
                  ].map((n, i) => (
                    <div key={n.label} className="flex items-center justify-between py-4 border-b border-outline-variant/10 last:border-0">
                      <div>
                        <p className="font-semibold text-on-surface">{n.label}</p>
                        <p className="text-sm text-on-surface-variant">{n.desc}</p>
                      </div>
                      <button onClick={() => setNotifEnabled(v => !v && i === 0 ? false : true)} className={`w-12 h-6 rounded-full relative transition-colors ${notifEnabled ? 'bg-primary' : 'bg-slate-300'}`}>
                        <div className={`absolute top-[2px] w-5 h-5 bg-white rounded-full shadow transition-transform ${notifEnabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 3 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm">
                  <div className="bg-gradient-to-br from-primary to-teal-800 text-white rounded-2xl p-8 mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-4">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>PRO PLAN
                    </div>
                    <h3 className="text-3xl font-extrabold mb-2">Premium Career Pass</h3>
                    <p className="text-white/80">Unlimited AI resume reviews, priority matching, and exclusive mentor access.</p>
                    <p className="text-white/60 text-sm mt-4">Next billing: October 12, 2025</p>
                  </div>
                  <div className="flex gap-4">
                    <button className="flex-1 py-3 border border-outline-variant rounded-full text-sm font-bold hover:bg-slate-50 transition-all">Cancel Plan</button>
                    <button className="flex-1 py-3 bg-primary text-white rounded-full text-sm font-bold shadow-lg hover:scale-105 active:scale-95 transition-all">Update Billing</button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
