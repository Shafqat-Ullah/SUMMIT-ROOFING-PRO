import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, Phone, MessageCircle, CheckCircle2, Clock, FileCheck2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import EstimateForm from '../components/EstimateForm';
import FAQAccordion from '../components/FAQAccordion';
import SectionHeading from '../components/SectionHeading';

const STEPS = [
  {
    number: '01',
    title: 'Submit Project Details',
    text: 'Complete the form with your Dallas address, service needed, and optional roof photos.',
  },
  {
    number: '02',
    title: 'Instant WhatsApp Dispatch',
    text: 'Your inquiry opens directly in WhatsApp (+923471955507) with our senior estimator.',
  },
  {
    number: '03',
    title: 'On-Site Inspection & Quote',
    text: 'We inspect your roof, document findings, and deliver a transparent written estimate.',
  },
];

export default function EstimatePage() {
  useSEO({
    title: 'Get a Free Roofing Estimate | Summit Roofing Pro Dallas, TX',
    description:
      'Request a fast, no-obligation roofing estimate in Dallas, Texas. Submit your project details and send directly via WhatsApp to Summit Roofing Pro.',
  });

  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const directWaUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I'd like to request a free roofing estimate in Dallas, TX.`
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] text-white py-14 sm:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 30%, #FFD500 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
              100% Free & No Obligation
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Get Your Free Dallas Roofing Estimate
            </h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Fill out the estimator form below. Once submitted, your full project details are sent
              straight to our WhatsApp dispatch ({SITE_CONFIG.whatsappNumberDisplay}) for rapid response.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-14 sm:py-20 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Estimate Form */}
          <div className="lg:col-span-8">
            <EstimateForm defaultService={preselectedService} />
          </div>

          {/* Sidebar Info */}
          <aside className="lg:col-span-4 space-y-6">
            {/* 3-Step Process */}
            <div className="bg-[#111111] text-white rounded-3xl p-7 space-y-6 shadow-card">
              <h2 className="font-display font-extrabold text-xl text-[#FFD500]">
                How Your Free Estimate Works
              </h2>
              <div className="space-y-5">
                {STEPS.map((step) => (
                  <div key={step.number} className="flex items-start gap-4">
                    <span className="w-9 h-9 rounded-xl bg-[#FFD500] text-[#111111] font-display font-extrabold text-sm flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base text-white">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-neutral-300 mt-1 leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Guarantees */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-7 space-y-4 shadow-card">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#111111]" />
                <h3 className="font-display font-extrabold text-lg text-[#111111]">
                  What Every Quote Includes
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-neutral-700">
                {[
                  '21-Point Roof, Flashing & Decking Inspection',
                  'High-Resolution Roof & Attic Photo Report',
                  'Line-Item Written Pricing (Good / Better / Best)',
                  'Insurance Claim Documentation (If Storm-Damaged)',
                  '25-Year Workmanship Warranty Coverage',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD500] fill-[#111111] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-neutral-200 space-y-2.5">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Quick WhatsApp Chat</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-2 border-[#111111] text-[#111111] font-bold text-sm hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FFD500]/25 text-[#111111] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#111111] flex items-center gap-1">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Fast Turnaround
                </p>
                <p className="text-neutral-600 mt-0.5">
                  Most Dallas inspections scheduled within 24 hours.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Estimate FAQs" title="Before Your Inspection" />
          <div className="mt-10">
            <FAQAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
