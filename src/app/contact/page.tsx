'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 py-20">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <motion.header variants={fadeUp} custom={0} className="text-center mb-20 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold font-headline tracking-tight text-on-surface mb-6">Let&apos;s <span className="text-primary">Connect</span></h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">Have questions about Campus2Career? We&apos;d love to hear from you. Our team is ready to help.</p>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div variants={fadeUp} custom={1} className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-12 shadow-sm">
              <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">Send us a message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">First Name</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="John" /></div>
                  <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Last Name</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="Doe" /></div>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Email Address</label><input className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="john@university.edu" type="email" /></div>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Subject</label><select className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none appearance-none"><option>General Inquiry</option><option>Technical Support</option><option>Partnership</option><option>Billing</option></select></div>
                <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Message</label><textarea className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-fixed outline-none resize-none" rows={5} placeholder="Tell us how we can help..." /></div>
                <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-full shadow-lg shadow-primary/20 hover:-translate-y-0.5 active:scale-95 transition-all">Send Message</button>
              </form>
            </motion.div>

            {/* Info Cards */}
            <motion.div variants={fadeUp} custom={2} className="space-y-8">
              <div className="bg-primary-container/20 rounded-2xl p-8">
                <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center mb-4"><span className="material-symbols-outlined text-on-primary-container">mail</span></div>
                <h3 className="font-headline text-xl font-bold mb-2">Email Us</h3>
                <p className="text-on-surface-variant text-sm mb-4">Our team typically responds within 24 hours.</p>
                <a className="text-primary font-bold text-sm hover:underline" href="mailto:support@campus2career.ai">support@campus2career.ai</a>
              </div>
              <div className="bg-secondary-container/20 rounded-2xl p-8">
                <div className="w-12 h-12 bg-secondary-container rounded-2xl flex items-center justify-center mb-4"><span className="material-symbols-outlined text-on-secondary-container">location_on</span></div>
                <h3 className="font-headline text-xl font-bold mb-2">Visit Us</h3>
                <p className="text-on-surface-variant text-sm">Innovation Hub, Stanford University<br />Palo Alto, CA 94305</p>
              </div>
              <div className="bg-tertiary-container/20 rounded-2xl p-8">
                <div className="w-12 h-12 bg-tertiary-container rounded-2xl flex items-center justify-center mb-4"><span className="material-symbols-outlined text-on-tertiary-container">schedule</span></div>
                <h3 className="font-headline text-xl font-bold mb-2">Office Hours</h3>
                <p className="text-on-surface-variant text-sm">Monday — Friday: 9:00 AM — 6:00 PM PST<br />Weekend: Emergency support only</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
