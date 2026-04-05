'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-8 py-20">
        <h1 className="font-headline text-4xl font-extrabold text-on-surface mb-2">Terms of Service</h1>
        <p className="text-on-surface-variant mb-12">Last updated: March 15, 2025</p>
        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">1. Acceptance of Terms</h2>
            <p className="text-on-surface-variant leading-relaxed">By accessing or using Campus2Career, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not access or use the platform. These terms apply to all users, including students, companies, and faculty members.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">2. User Accounts</h2>
            <p className="text-on-surface-variant leading-relaxed">You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your credentials. You must immediately notify us of any unauthorized use of your account. One person may not maintain multiple accounts.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">3. Acceptable Use</h2>
            <p className="text-on-surface-variant leading-relaxed">You agree not to submit false information, impersonate another person, spam other users, attempt to gain unauthorized access to the platform, or use automated scripts to scrape data. Violations may result in immediate account termination.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">4. Internship Listings</h2>
            <p className="text-on-surface-variant leading-relaxed">Companies are responsible for the accuracy of their internship listings. Campus2Career does not guarantee the availability or terms of any internship. We reserve the right to remove listings that violate our policies or applicable laws.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">5. AI Features</h2>
            <p className="text-on-surface-variant leading-relaxed">AI-generated recommendations, resume analysis, and career suggestions are provided for informational purposes only and should not be considered professional advice. Matching scores are algorithmic estimates and do not guarantee employment outcomes.</p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-3">6. Limitation of Liability</h2>
            <p className="text-on-surface-variant leading-relaxed">Campus2Career is provided &quot;as is&quot; without warranties of any kind. We shall not be liable for any indirect, incidental, or consequential damages arising from your use of the platform. Our total liability shall not exceed the amount paid by you in the preceding 12 months.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
