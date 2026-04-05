'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const plans = [
  { name: 'Free for Students', price: '$0', period: '/forever', desc: 'Everything you need to launch your career path and secure your first internship.',
    features: ['Unlimited Internship Applications', 'AI Resume Builder (Basic)', 'Community Network Access', 'Skill Assessment Badges'],
    icon: 'check_circle', iconColor: 'text-secondary', btnStyle: 'bg-surface-container-highest text-on-surface hover:bg-surface-container-high', btnText: 'Start Learning', featured: false },
  { name: 'Company Pro', price: '$149', period: '/month', desc: 'Scale your hiring with advanced matching and AI-powered candidate screening.',
    features: ['Unlimited Active Job Posts', 'AI-Powered Talent Matching', 'Direct Messaging Pipeline', 'Brand Customization Tools', 'Priority Support'],
    icon: 'verified', iconColor: 'text-primary', btnStyle: 'bg-primary text-on-primary hover:bg-primary-dim shadow-lg shadow-primary/20', btnText: 'Upgrade to Pro', featured: true },
  { name: 'Faculty Enterprise', price: 'Custom', period: '', desc: 'Unified platform for universities to track alumni success and student placement.',
    features: ['White-label Campus Portal', 'Alumni Engagement Tracking', 'Batch Student Uploads', 'API & LMS Integration', 'Dedicated Account Manager'],
    icon: 'hub', iconColor: 'text-tertiary', btnStyle: 'bg-tertiary text-on-tertiary hover:opacity-90', btnText: 'Contact Faculty Sales', featured: false },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-20 bg-mesh">
        <motion.header initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-center mb-20 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold font-headline tracking-tight text-on-surface mb-6">
            Invest in your <span className="text-primary">future potential.</span>
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">Choose the plan that fits your career stage. From students building their first resume to enterprises shaping the next generation of talent.</p>
        </motion.header>

        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} custom={i + 1} className={`p-8 rounded-[2rem] flex flex-col transition-all hover:-translate-y-1 ${plan.featured ? 'relative bg-white ring-4 ring-primary-container shadow-xl' : 'bg-surface-container-lowest'}`}>
              {plan.featured && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase">Most Popular</div>}
              <div className={`mb-8 ${plan.featured ? 'pt-2' : ''}`}>
                <h3 className="text-xl font-bold font-headline text-on-surface mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1"><span className="text-4xl font-extrabold text-on-surface">{plan.price}</span>{plan.period && <span className="text-on-surface-variant">{plan.period}</span>}</div>
              </div>
              <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">{plan.desc}</p>
              <ul className="space-y-5 mb-10 flex-grow">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={`material-symbols-outlined ${plan.iconColor}`}>{plan.icon}</span>
                    <span className="text-sm font-medium text-on-surface">{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 font-bold rounded-full transition-all active:scale-95 ${plan.btnStyle}`}>{plan.btnText}</button>
            </motion.div>
          ))}
        </motion.div>

        {/* Bento Features */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-secondary-container/30 p-10 rounded-[2.5rem]">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">auto_awesome</span>
            <h4 className="text-2xl font-bold font-headline mb-3 text-on-secondary-container">Smart Matching</h4>
            <p className="text-on-secondary-container/80 leading-relaxed">Our AI understands the nuances between a student&apos;s project experience and professional requirements.</p>
          </div>
          <div className="bg-primary-container/30 p-10 rounded-[2.5rem]">
            <span className="material-symbols-outlined text-primary text-4xl mb-4">insights</span>
            <h4 className="text-2xl font-bold font-headline mb-3 text-on-primary-container">Insights</h4>
            <p className="text-on-primary-container/80 text-sm leading-relaxed">Real-time market demand data across industries.</p>
          </div>
          <div className="bg-tertiary-container/30 p-10 rounded-[2.5rem]">
            <span className="material-symbols-outlined text-tertiary text-4xl mb-4">shield</span>
            <h4 className="text-2xl font-bold font-headline mb-3 text-on-tertiary-container">Verified</h4>
            <p className="text-on-tertiary-container/80 text-sm leading-relaxed">Identity and credential verification for every student.</p>
          </div>
        </div>

        {/* FAQ */}
        <section className="bg-surface-container-low py-20 px-8 rounded-[3rem] mt-32 -mx-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-headline text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { q: 'Can students really use it for free?', a: 'Absolutely. We believe talent should have no barrier to entry. Our core student tools will always be free.' },
                { q: 'How does billing work for Companies?', a: 'Monthly subscriptions can be cancelled at any time. We also offer annual plans with a 20% discount.' },
                { q: 'What is Faculty Enterprise?', a: "It's a dedicated portal for career centers to manage their entire student body's transition into the workforce." },
                { q: 'Is my data secure?', a: 'We use bank-grade encryption and are fully SOC2 compliant to ensure student and company privacy.' },
              ].map((faq) => (
                <div key={faq.q}><h5 className="font-bold mb-2 text-on-surface">{faq.q}</h5><p className="text-on-surface-variant text-sm">{faq.a}</p></div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
