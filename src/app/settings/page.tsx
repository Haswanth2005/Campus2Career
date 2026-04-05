'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuthStore } from '@/store/auth-store';
import { updateUserProfile } from '@/services/user-service';
import { uploadAvatar, uploadResume } from '@/services/storage-service';

const tabs = ['Profile Details', 'Skills & Resume', 'Security', 'Notifications'];

export default function SettingsPage() {
  const { firebaseUser, profile, setProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState(0);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [toastError, setToastError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const [notifPrefs, setNotifPrefs] = useState({
    newMatches: true,
    applicationUpdates: true,
    assignmentReminders: true,
    weeklyDigest: false,
  });
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    bio: '',
    university: '',
    degree: '',
    graduation_year: '',
    phone: '',
    location: '',
    skills: '',
  });

  const showToast = (msg: string, isError = false) => {
    setToast(msg);
    setToastError(isError);
    setTimeout(() => setToast(''), 3000);
  };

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
        location: profile.location || '',
        skills: profile.skills?.join(', ') || '',
      });
    } else if (firebaseUser) {
      setForm(f => ({ ...f, email: firebaseUser.email || '', full_name: firebaseUser.displayName || '' }));
    }
  }, [profile, firebaseUser]);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!profile?.id) return;
    setSaving(true);
    try {
      const updates = {
        full_name: form.full_name,
        bio: form.bio,
        university: form.university,
        degree: form.degree,
        graduation_year: form.graduation_year ? parseInt(form.graduation_year) : undefined,
        phone: form.phone,
        location: form.location,
        skills: form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      
      const result = await updateUserProfile(profile.id, updates);
      if (result.success && result.data) {
        setProfile(result.data);
        showToast('Profile saved successfully! ✓');
      } else {
        throw new Error(result.error || 'Failed to save');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to save. Please try again.', true);
    }
    setSaving(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile?.id) return;

    setUploading(true);
    try {
      const result = await uploadAvatar(file, profile.id);
      if (result.success && result.data) {
        const updateResult = await updateUserProfile(profile.id, { avatar_url: result.data.url });
        if (updateResult.success && updateResult.data) {
          setProfile(updateResult.data);
          showToast('Profile photo updated! ✓');
        }
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to upload photo.', true);
    }
    setUploading(false);
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile?.id) return;

    setUploading(true);
    try {
      const result = await uploadResume(file, profile.id);
      if (result.success && result.data) {
        const updateResult = await updateUserProfile(profile.id, { resume_url: result.data.url });
        if (updateResult.success && updateResult.data) {
          setProfile(updateResult.data);
          showToast('Resume uploaded! ✓');
        }
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to upload resume.', true);
    }
    setUploading(false);
  };

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-8 py-12 min-h-[calc(100vh-160px)]">
        {toast && (
          <div className={`fixed top-6 right-6 px-6 py-3 rounded-2xl shadow-xl z-50 font-bold text-white ${toastError ? 'bg-error' : 'bg-primary'}`}>{toast}</div>
        )}

        <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
        <input ref={resumeInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeUpload} />

        <div className="mb-12">
          <h1 className="text-5xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Settings</h1>
          <p className="text-on-surface-variant text-lg">Manage your profile and preferences.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <nav className="w-full lg:w-64 flex flex-row lg:flex-col gap-1 overflow-x-auto pb-4 lg:pb-0">
            {tabs.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} className={`whitespace-nowrap px-6 py-3 rounded-xl text-left font-semibold transition-all ${activeTab === i ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>{tab}</button>
            ))}
          </nav>

          <div className="flex-1 space-y-8">
            {activeTab === 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm">
                <div className="flex items-center gap-6 mb-10">
                  <div className="relative group">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt="Avatar" className="w-24 h-24 rounded-full object-cover" />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center text-4xl font-bold text-primary">
                        {(form.full_name || 'U').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <button 
                      onClick={() => avatarInputRef.current?.click()}
                      disabled={uploading}
                      className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-white">photo_camera</span>
                    </button>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-on-surface">{form.full_name || 'Your Name'}</h2>
                    <p className="text-on-surface-variant">{form.email}</p>
                    <p className="text-xs text-primary mt-1 capitalize">{profile?.role || 'User'}</p>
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
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Location</label>
                    <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="San Francisco, CA" value={form.location} onChange={e => set('location', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Degree</label>
                    <input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="B.S. Computer Science" value={form.degree} onChange={e => set('degree', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Graduation Year</label>
                    <select className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none appearance-none" value={form.graduation_year} onChange={e => set('graduation_year', e.target.value)}>
                      <option value="">Select year</option>
                      {[2024, 2025, 2026, 2027, 2028, 2029].map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-4 pt-8 border-t mt-8">
                  <button onClick={handleSave} disabled={saving} className="px-10 py-4 bg-primary text-on-primary rounded-full font-bold shadow-xl shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60">
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                  <h2 className="font-bold text-xl text-on-surface mb-6">Skills</h2>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Your Skills (comma separated)</label>
                    <input 
                      className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" 
                      placeholder="React, TypeScript, Figma, Python..."
                      value={form.skills}
                      onChange={e => set('skills', e.target.value)}
                    />
                  </div>
                  {form.skills && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {form.skills.split(',').map(s => s.trim()).filter(Boolean).map(skill => (
                        <span key={skill} className="px-3 py-1 bg-primary-container/20 text-primary text-sm font-bold rounded-full">{skill}</span>
                      ))}
                    </div>
                  )}
                  <button onClick={handleSave} disabled={saving} className="mt-6 px-8 py-3 bg-primary text-white rounded-full font-bold disabled:opacity-60">
                    {saving ? 'Saving...' : 'Save Skills'}
                  </button>
                </div>

                <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                  <h2 className="font-bold text-xl text-on-surface mb-6">Resume</h2>
                  {profile?.resume_url ? (
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">description</span>
                        <div>
                          <p className="font-bold text-on-surface">Resume uploaded</p>
                          <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">View resume</a>
                        </div>
                      </div>
                      <button onClick={() => resumeInputRef.current?.click()} disabled={uploading} className="px-4 py-2 bg-surface-container text-on-surface rounded-full text-sm font-bold hover:bg-surface-container-high">
                        Replace
                      </button>
                    </div>
                  ) : (
                    <div 
                      onClick={() => resumeInputRef.current?.click()}
                      className="border-2 border-dashed border-primary-container rounded-xl p-8 text-center cursor-pointer hover:bg-primary-container/5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-4xl text-primary mb-2">upload_file</span>
                      <p className="font-bold text-on-surface">Upload your resume</p>
                      <p className="text-sm text-on-surface-variant">PDF, DOC, or DOCX (max 5MB)</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 2 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] p-8 shadow-sm space-y-6">
                <h2 className="font-bold text-xl text-on-surface">Security Settings</h2>
                <div className="bg-surface-container-low p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-on-surface">Connected Email</p>
                    <p className="text-sm text-on-surface-variant">{firebaseUser?.email}</p>
                  </div>
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full">
                    {firebaseUser?.emailVerified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
                <div className="bg-primary-container/10 p-6 rounded-2xl">
                  <p className="font-bold text-on-surface mb-1">Authentication Provider</p>
                  <p className="text-sm text-on-surface-variant">
                    {firebaseUser?.providerData?.[0]?.providerId === 'google.com' ? 'Google Sign-In' : 'Email & Password'}
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 3 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] p-8 shadow-sm space-y-6">
                <h2 className="font-bold text-xl text-on-surface">Notification Preferences</h2>
                {[
                  { key: 'newMatches' as const, label: 'New internship matches', desc: 'Get notified when AI finds internships matching your profile' },
                  { key: 'applicationUpdates' as const, label: 'Application updates', desc: 'Status changes on your applications' },
                  { key: 'assignmentReminders' as const, label: 'Assignment reminders', desc: 'Faculty assignment due date alerts' },
                  { key: 'weeklyDigest' as const, label: 'Weekly digest', desc: 'Summary of your activity and recommendations' },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between py-4 border-b border-outline-variant/10 last:border-0">
                    <div>
                      <p className="font-semibold text-on-surface">{n.label}</p>
                      <p className="text-sm text-on-surface-variant">{n.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifPrefs(prev => ({ ...prev, [n.key]: !prev[n.key] }))}
                      className={`w-12 h-6 rounded-full relative transition-colors ${notifPrefs[n.key] ? 'bg-primary' : 'bg-slate-300'}`}
                      aria-label={`Toggle ${n.label}`}
                    >
                      <div className={`absolute top-[2px] w-5 h-5 bg-white rounded-full shadow transition-transform ${notifPrefs[n.key] ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
