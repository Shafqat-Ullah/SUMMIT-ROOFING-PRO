import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  Phone,
  Target,
  HardHat,
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../data/siteConfig';
import SectionHeading from '../components/SectionHeading';
import ServiceAreasSection from '../components/ServiceAreasSection';
import ContactCTA from '../components/ContactCTA';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Honest Inspections First',
    description:
      'If a targeted repair solves your leak, we tell you honestly—never pushing an unnecessary full replacement.',
  },
  {
    icon: HardHat,
    title: 'Certified In-House Standards',
    description:
      'Every crew follows strict OSHA safety protocols, manufacturer nailing patterns, and Texas building codes.',
  },
  {
    icon: Target,
    title: 'Clear Line-Item Estimates',
    description:
      'Zero vague allowances or surprise change orders. You know every material spec and cost upfront.',
  },
  {
    icon: Users,
    title: 'Direct Estimator Access',
    description:
      'Message your dedicated project coordinator directly on WhatsApp or phone from inspection to final walkthrough.',
  },
];

export default function AboutPage() {
  useSEO({
    title: 'About Us | Summit Roofing Pro — Dallas, TX Roofing Experts',
    description:
      'Learn about Summit Roofing Pro in Dallas, Texas. Over 15 years of licensed residential and commercial roofing excellence, storm restoration, and 25-year warranties.',
  });

  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 20%, #FFD500 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
              About Summit Roofing Pro
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Dallas Roofing Built on Craftsmanship & Accountability
            </h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Founded to raise the bar for residential and commercial roofing in North Texas, Summit
              Roofing Pro pairs American-grade roofing systems with responsive local service.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#111111] shadow-card">
                <img
                  src="/images/about-team.jpg"
                  alt="Summit Roofing Pro Dallas team standing in front of a newly roofed Texas home"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-[#111111]/95 text-white p-5 rounded-2xl border border-white/15 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-2xl text-[#FFD500]">3,400+</p>
                    <p className="text-xs text-neutral-300">Dallas-Fort Worth Roofs Completed</p>
                  </div>
                  <div className="h-10 w-px bg-white/15" />
                  <div>
                    <p className="font-display font-extrabold text-2xl text-[#FFD500]">25-Year</p>
                    <p className="text-xs text-neutral-300">Workmanship Warranty</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="Protecting What Matters Most Under Texas Skies"
              />
              <p className="text-neutral-600 leading-relaxed">
                North Texas roofs face some of the harshest weather in the country—triple-digit UV
                exposure in August, sudden spring hailstorms, and high straight-line winds. Too many
                contractors cut corners with thin underlayment, improper nail placement, or poor
                attic ventilation.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                At <strong>Summit Roofing Pro</strong>, we treat every property like our own home.
                From precision decking audits and Class 4 impact-resistant shingles to energy-saving
                white TPO commercial membranes, every layer of your roof is documented with photos
                and backed in writing.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  'Full General Liability & Workers’ Compensation Coverage',
                  'GAF, Owens Corning, CertainTeed & Carlisle System Expertise',
                  'Dedicated Project Manager & Direct WhatsApp Photo Updates',
                  'Serving Homeowners, Property Managers & Commercial Owners',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm font-semibold text-[#111111]">
                    <CheckCircle2 className="w-5 h-5 text-[#FFD500] fill-[#111111] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/estimate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm transition-colors"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#111111] text-[#111111] font-bold text-sm hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#F7F7F5] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Standards"
            title="Four Pillars Behind Every Roof We Build"
            subtitle="How we earn 5-star referrals across Dallas, Plano, Frisco, and Highland Park."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-card space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#111111] text-[#FFD500] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#111111]">{val.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-[#111111] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl">
                  Backed by Our 25-Year Transferable Workmanship Guarantee
                </h3>
                <p className="text-neutral-300 text-sm mt-1">
                  Adds real resale confidence and long-term protection for your Texas home.
                </p>
              </div>
            </div>
            <Link
              to="/projects"
              className="px-6 py-3.5 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm shrink-0 transition-colors"
            >
              See Our Recent Work
            </Link>
          </div>
        </div>
      </section>

      <ServiceAreasSection compact />
      <ContactCTA />
    </>
  );
}
