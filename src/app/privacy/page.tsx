'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-8 py-20">
        <h1 className="font-headline text-4xl font-extrabold text-on-surface mb-2">Privacy Policy</h1>
        <p className="text-on-surface-variant mb-12">Last updated: March 15, 2025</p>
        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">1. Information We Collect</h2>
            <p className="text-on-surface-variant leading-relaxed">We collect information you provide directly (name, email, academic records, resumes) and data generated through platform usage (application history, skill assessments, interaction patterns). We also collect technical data such as IP addresses, browser type, and device information through cookies and analytics.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">2. How We Use Your Information</h2>
            <p className="text-on-surface-variant leading-relaxed">Your data powers our AI matching engine to connect you with relevant internships. We use it to personalize your experience, generate skill gap analyses, and improve our career recommendation algorithms. Company data is used to match talent with open positions.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">3. Data Sharing</h2>
            <p className="text-on-surface-variant leading-relaxed">We share your profile data with employers only when you apply to their internships. Faculty mentors can view progress data for students under their supervision. We never sell personal data to third parties. Aggregated, anonymized data may be used for research and platform improvement.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">4. Data Security</h2>
            <p className="text-on-surface-variant leading-relaxed">We implement industry-standard security measures including AES-256 encryption at rest, TLS 1.3 for data in transit, and SOC2 Type II compliance. All AI processing occurs on secure, isolated infrastructure with no data retention beyond the active session.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">5. Your Rights</h2>
            <p className="text-on-surface-variant leading-relaxed">You can access, update, export, or delete your data at any time from your Settings page. You have the right to opt out of AI-powered recommendations and data processing. For data deletion requests, contact privacy@campus2career.ai.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">6. Contact</h2>
            <p className="text-on-surface-variant leading-relaxed">For privacy-related questions, reach us at privacy@campus2career.ai or through our <a href="/contact" className="text-primary font-bold hover:underline">Contact page</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
