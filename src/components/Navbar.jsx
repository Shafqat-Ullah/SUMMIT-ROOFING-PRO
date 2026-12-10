import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I would like to inquire about roofing services in Dallas, TX.`
  );

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#111111] text-white border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FFD500]" />
              <span>Serving Dallas-Fort Worth, TX</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFD500]" />
              <span>{SITE_CONFIG.licenseBadge}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-[#FFD500] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFD500]" />
              <span>{SITE_CONFIG.whatsappNumberDisplay}</span>
            </a>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#FFD500] hover:text-white transition-colors font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Dispatch</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
          scrolled ? 'border-neutral-200 shadow-md' : 'border-neutral-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-[#111111] flex items-center justify-center shadow-sm group-hover:bg-[#1E1E1E] transition-colors">
              <svg
                viewBox="0 0 64 64"
                className="w-7 h-7"
                aria-hidden="true"
              >
                <path d="M8 38 L32 14 L56 38 L48 38 L32 22 L16 38 Z" fill="#FFD500" />
                <path d="M18 49 L32 35 L46 49 L40 49 L32 41 L24 49 Z" fill="#FFFFFF" />
              </svg>
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-[#111111] block leading-none">
                SUMMIT <span className="text-[#111111] bg-[#FFD500] px-1.5 py-0.5 rounded">ROOFING PRO</span>
              </span>
              <span className="text-[11px] font-medium uppercase tracking-widest text-neutral-500 mt-1 block">
                Dallas, Texas
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#111111] text-[#FFD500]'
                      : 'text-[#111111] hover:bg-neutral-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-[#111111] text-[#111111] font-semibold text-sm hover:bg-[#111111] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <Link
              to="/estimate"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-bold text-sm shadow-sm hover:shadow transition-all"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2.5 rounded-lg border border-neutral-200 text-[#111111] hover:bg-neutral-100 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 px-4 py-5 space-y-4 shadow-xl">
            <div className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#111111] text-[#FFD500]'
                        : 'text-[#111111] hover:bg-neutral-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-[#111111] text-[#111111] font-bold text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SITE_CONFIG.whatsappNumberDisplay}</span>
              </a>
              <Link
                to="/estimate"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FFD500] text-[#111111] font-bold text-sm"
              >
                <span>Get Free Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
