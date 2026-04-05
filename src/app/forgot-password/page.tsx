'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
    } catch (err) {
      const msg = (err as Error).message;
      if (msg.includes('user-not-found')) setError('No account found with this email.');
      else if (msg.includes('invalid-email')) setError('Please enter a valid email address.');
      else setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-pastel-mesh">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="glass-card rounded-[2rem] p-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-6 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-on-primary text-3xl">lock_reset</span>
            </div>
            <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface mb-2">Reset Password</h1>
            <p className="text-on-surface-variant">We&apos;ll send a reset link to your email.</p>
          </div>

          {sent ? (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-secondary text-3xl">mark_email_read</span>
              </div>
              <div>
                <p className="font-bold text-on-surface text-lg mb-2">Email Sent!</p>
                <p className="text-on-surface-variant text-sm">Check <strong>{email}</strong> for a password reset link. It may take a minute.</p>
              </div>
              <Link href="/login" className="block w-full py-4 bg-primary text-on-primary font-bold rounded-full text-center hover:-translate-y-0.5 transition-all">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="p-3 bg-error-container/20 text-error text-sm rounded-xl text-center font-medium">{error}</div>}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant ml-1">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">mail</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-none outline-none focus:ring-2 focus:ring-primary-fixed rounded-2xl" type="email" placeholder="student@university.edu" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-primary to-primary-dim text-on-primary font-bold rounded-full shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-60">
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
              <Link href="/login" className="block text-center text-sm text-on-surface-variant hover:text-primary transition-colors">← Back to Sign In</Link>
            </form>
          )}
        </div>
      </motion.div>
    </main>
  );
}
