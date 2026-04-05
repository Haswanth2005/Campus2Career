import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-100 py-12 bg-white">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-4 text-center md:text-left">
          <span className="font-bold text-slate-900 text-xl block font-headline">
            Campus2Career
          </span>
          <p className="text-xs text-slate-500">
            © 2024 Campus2Career AI. Curating the future of work.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <Link
            href="/about"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            About Us
          </Link>
          <Link
            href="/privacy"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            Terms of Service
          </Link>
          <Link
            href="/contact"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            Contact Support
          </Link>
          <Link
            href="/dashboard/company"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            For Employers
          </Link>
          <Link
            href="/dashboard/faculty"
            className="text-xs text-slate-500 hover:text-teal-500 underline decoration-teal-500/30 transition-opacity opacity-80 hover:opacity-100"
          >
            For Faculty
          </Link>
        </div>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
            <span className="material-symbols-outlined">public</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
