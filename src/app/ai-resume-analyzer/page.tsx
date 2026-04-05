'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';

export default function AIResumeAnalyzerPage() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <DashboardTopBar />
        <div className="max-w-5xl mx-auto px-8 py-12">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-primary-container/30 px-4 py-2 rounded-full text-sm font-semibold text-primary mb-4">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>AI-Powered Analysis
            </div>
            <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Resume Analyzer</h1>
            <p className="text-on-surface-variant text-lg">Get instant AI-powered feedback to optimize your resume for top internships.</p>
          </div>

          {!uploaded ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] p-12 shadow-sm border-2 border-dashed border-primary-container text-center" onClick={() => setUploaded(true)}>
              <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-4xl">upload_file</span>
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-2">Upload Your Resume</h3>
              <p className="text-on-surface-variant text-sm mb-6 max-w-md mx-auto">Drag and drop your PDF or DOCX file here, or click to browse. Max 5MB.</p>
              <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Browse Files</button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              {/* Score Card */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-headline text-2xl font-bold">Analysis Results</h2>
                  <span className="px-4 py-2 bg-secondary-container text-on-secondary-container text-sm font-bold rounded-full">Score: 82/100</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Content', score: 85, color: 'bg-primary' },
                    { label: 'Keywords', score: 78, color: 'bg-secondary' },
                    { label: 'Format', score: 90, color: 'bg-tertiary' },
                    { label: 'Impact', score: 75, color: 'bg-primary-dim' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="relative w-20 h-20 mx-auto mb-3">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                          <path className="stroke-surface-container-high" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" />
                          <path className={`stroke-current ${s.color.replace('bg-', 'text-')}`} strokeDasharray={`${s.score}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{s.score}</span>
                      </div>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-secondary-container/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4"><span className="material-symbols-outlined text-secondary">thumb_up</span><h3 className="font-bold text-lg">Strengths</h3></div>
                  <ul className="space-y-3">
                    {['Strong action verbs in experience section', 'Clean and scannable formatting', 'Good use of quantified achievements'].map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm"><span className="material-symbols-outlined text-secondary text-sm mt-0.5">check</span>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-tertiary-container/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4"><span className="material-symbols-outlined text-tertiary">lightbulb</span><h3 className="font-bold text-lg">Improvements</h3></div>
                  <ul className="space-y-3">
                    {['Add more industry-specific keywords', 'Include a skills summary section', 'Expand on project outcomes and metrics'].map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm"><span className="material-symbols-outlined text-tertiary text-sm mt-0.5">arrow_right</span>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Download Optimized Resume</button>
                <button onClick={() => setUploaded(false)} className="bg-surface-container-highest text-on-surface px-8 py-3 rounded-full font-bold hover:bg-surface-dim transition-all">Upload Another</button>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
