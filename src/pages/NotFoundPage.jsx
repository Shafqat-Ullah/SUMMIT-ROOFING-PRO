import { Link } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found | Summit Roofing Pro',
    description: 'The requested page could not be found. Return to Summit Roofing Pro Dallas, TX.',
  });

  return (
    <section className="py-28 bg-[#F7F7F5] text-center px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
          404 Error
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#111111]">
          Page Not Found
        </h1>
        <p className="text-neutral-600 text-base sm:text-lg">
          Sorry, the page you are looking for does not exist or has moved. Return to our homepage
          or request a free Dallas roofing estimate.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] text-white font-bold text-sm hover:bg-neutral-800 transition-colors"
          >
            <Home className="w-4 h-4 text-[#FFD500]" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/estimate"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFD500] text-[#111111] font-extrabold text-sm hover:bg-[#E6BF00] transition-colors"
          >
            <span>Get Free Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
