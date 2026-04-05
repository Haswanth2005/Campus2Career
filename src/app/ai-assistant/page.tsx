'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const suggestions = ['Review my resume for product design roles', 'What skills should I learn for UX?', 'Help me prepare for a design interview'];

export default function AICareerAssistantPage() {
  const router = useRouter();
  const { firebaseUser, profile, initialized } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hello! 👋 I'm your AI Career Curator. I can help you with resume optimization, career pathing, interview prep, and skill recommendations. What would you like to work on today?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Protect route - redirect if not authenticated
  useEffect(() => {
    if (initialized && !firebaseUser) {
      router.push('/login');
    }
  }, [firebaseUser, initialized, router]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', text: data.reply || data.error || 'Sorry, I could not process that request.' }]);
    } catch {
      setMessages([...newMessages, { role: 'assistant', text: "I'm having trouble connecting to the AI service. Please check your Gemini API key in .env.local." }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar role={profile?.role || 'student'} />
      <main className="ml-64 min-h-screen flex flex-col">
        <DashboardTopBar userName={profile?.full_name || 'User'} userSubtitle={profile?.role || 'Campus2Career'} />
        <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-8 py-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary-container/30 px-4 py-2 rounded-full text-sm font-semibold text-primary mb-4">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>AI-Powered
            </div>
            <h1 className="font-headline text-3xl font-extrabold text-on-surface">Career Assistant</h1>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 mb-6">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === 'user' ? 'justify-end' : 'gap-3'}`}>
                {m.role === 'assistant' && (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined text-white text-xl">auto_awesome</span>
                  </div>
                )}
                <div className={`max-w-[75%] p-5 rounded-2xl ${m.role === 'user' ? 'bg-primary text-white rounded-br-sm' : 'bg-white text-slate-900 rounded-bl-sm shadow-sm'}`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-white text-xl animate-pulse">auto_awesome</span>
                </div>
                <div className="bg-white p-5 rounded-2xl rounded-bl-sm shadow-sm">
                  <div className="flex gap-1"><div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" /><div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '0.1s'}} /><div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} /></div>
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-3 mb-6 justify-center">
              {suggestions.map((s) => (
                <button key={s} onClick={() => setInput(s)} className="px-4 py-2 bg-surface-container-lowest rounded-full text-xs font-bold text-on-surface-variant border border-outline-variant/10 hover:bg-surface-container-low transition-colors">{s}</button>
              ))}
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-4">
            <input className="flex-1 border-none text-sm focus:ring-0 focus:outline-none" placeholder="Ask me anything about your career..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} disabled={loading} />
            <button onClick={handleSend} disabled={loading} className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-60">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
