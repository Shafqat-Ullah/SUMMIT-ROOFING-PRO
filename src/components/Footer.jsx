import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';
import { ROOFING_SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I have a question about roofing services in Dallas, TX.`
  );

  return (
    <footer className="bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFD500] flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="w-6 h-6" aria-hidden="true">
                  <path d="M8 38 L32 14 L56 38 L48 38 L32 22 L16 38 Z" fill="#111111" />
                  <path d="M18 49 L32 35 L46 49 L40 49 L32 41 L24 49 Z" fill="#111111" />
                </svg>
              </div>
              <div>
                <span className="font-display font-extrabold text-lg tracking-tight block leading-none">
                  SUMMIT ROOFING PRO
                </span>
                <span className="text-[11px] uppercase tracking-widest text-[#FFD500] block mt-1">
                  Dallas, Texas
                </span>
              </div>
            </Link>

            <p className="text-neutral-400 text-sm leading-relaxed">
              Protecting Dallas-Fort Worth homes and commercial properties with precision roof
              installations, rapid storm restoration, and industry-leading warranties.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-neutral-300">
              <ShieldCheck className="w-4 h-4 text-[#FFD500] shrink-0" />
              <span>{SITE_CONFIG.licenseBadge}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFD500] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-neutral-300 hover:text-[#FFD500] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/estimate"
                  className="text-[#FFD500] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Get Free Estimate</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFD500] mb-5">
              Roofing Services
            </h3>
            <ul className="space-y-3 text-sm">
              {ROOFING_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-neutral-300 hover:text-[#FFD500] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFD500] mb-5">
              Dallas Office & Dispatch
            </h3>
            <ul className="space-y-4 text-sm text-neutral-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FFD500] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3 hover:text-[#FFD500] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FFD500] shrink-0" />
                  <span>{SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FFD500] font-semibold hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 hover:text-[#FFD500] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FFD500] shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FFD500] shrink-0 mt-0.5" />
                <div>
                  <span className="block">{SITE_CONFIG.hours}</span>
                  <span className="text-xs text-[#FFD500]">{SITE_CONFIG.emergencyNote}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © {currentYear} {SITE_CONFIG.businessName}. All rights reserved. Proudly serving Dallas,
            Texas & surrounding DFW communities.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/estimate" className="hover:text-[#FFD500] transition-colors">
              Free Roof Inspection
            </Link>
            <Link to="/contact" className="hover:text-[#FFD500] transition-colors">
              Contact Dispatch
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
