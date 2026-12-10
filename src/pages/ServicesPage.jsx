import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { ROOFING_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import ContactCTA from '../components/ContactCTA';

export default function ServicesPage() {
  useSEO({
    title: 'Roofing Services in Dallas, TX | Summit Roofing Pro',
    description:
      'Explore Roof Installation, Roof Repair, Roof Replacement, Commercial Roofing, Storm Damage Repair, and Gutter Installation in Dallas, TX.',
  });

  return (
    <>
      {/* Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 20%, #FFD500 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
              Dallas Roofing Services
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Complete Roofing & Gutter Systems Built for Texas Weather
            </h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Every service is executed by experienced Dallas roofing crews using Class 4 impact
              materials, reinforced flashing, and industry-leading warranties.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {ROOFING_SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#FFD500] text-white hover:text-[#111111] text-xs font-bold transition-colors"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {ROOFING_SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.businessName}, I'd like a free estimate for ${service.title} in Dallas, TX.`
            );

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 rounded-3xl border border-neutral-200 bg-[#F7F7F5] overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={`${service.title} by Summit Roofing Pro Dallas`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-wider shadow">
                    {service.shortTag}
                  </span>
                </div>

                <div
                  className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <h2 className="font-display font-extrabold text-3xl text-[#111111]">
                      {service.title}
                    </h2>
                    <p className="text-neutral-700 text-base leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {service.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-sm text-[#111111]">
                          <CheckCircle2 className="w-4 h-4 text-[#FFD500] fill-[#111111] shrink-0 mt-0.5" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-neutral-200 space-y-5">
                    <div className="flex flex-wrap gap-4 text-xs font-bold text-neutral-700">
                      <span className="inline-flex items-center gap-1.5 bg-white px-3 py-2 rounded-lg border border-neutral-200">
                        <ShieldCheck className="w-4 h-4 text-[#111111]" />
                        {service.warranty}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-white px-3 py-2 rounded-lg border border-neutral-200">
                        <Clock className="w-4 h-4 text-[#111111]" />
                        {service.turnaround}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/estimate?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm transition-colors shadow-sm"
                      >
                        <span>Request {service.title} Estimate</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#111111] hover:bg-neutral-800 text-white font-bold text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#FFD500]" />
                        <span>Ask on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#F7F7F5] border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service FAQs"
            title="Questions About Materials & Warranties"
          />
          <div className="mt-10">
            <FAQAccordion />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
