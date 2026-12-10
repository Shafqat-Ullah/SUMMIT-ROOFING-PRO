import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactCTA({
  title = 'Ready to Protect Your Dallas Property?',
  subtitle = 'Get a fast, transparent, no-obligation roofing estimate sent straight to our senior estimators via WhatsApp or phone.',
}) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I would like to schedule a free roof inspection in Dallas, TX.`
  );

  return (
    <section className="bg-[#111111] text-white py-20 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #FFD500 0%, transparent 45%), radial-gradient(circle at 80% 80%, #FFD500 0%, transparent 40%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD500]/15 border border-[#FFD500]/30 text-[#FFD500] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Free Dallas Roof Inspections</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
              {title}
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">{subtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 w-full lg:w-auto shrink-0">
            <Link
              to="/estimate"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm sm:text-base transition-all shadow-lg"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm sm:text-base transition-all"
            >
              <MessageCircle className="w-5 h-5 text-[#FFD500]" />
              <span>WhatsApp Now</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white/20 font-bold text-sm sm:text-base transition-all"
            >
              <Phone className="w-4 h-4 text-[#FFD500]" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
