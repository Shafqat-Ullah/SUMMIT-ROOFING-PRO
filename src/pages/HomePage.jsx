import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Star,
  Clock,
  CheckCircle2,
  Phone,
  MapPin,
  ZoomIn,
  Hammer,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../data/siteConfig';
import { ROOFING_SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/testimonials';
import SectionHeading from '../components/SectionHeading';
import ServiceAreasSection from '../components/ServiceAreasSection';
import ContactCTA from '../components/ContactCTA';
import LightboxModal from '../components/LightboxModal';
import FAQAccordion from '../components/FAQAccordion';

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: 'Texas Storm & Heat Engineered',
    description:
      'Every shingle, metal panel, and TPO membrane is installed to exceed Dallas wind-uplift codes and withstand brutal North Texas summers.',
  },
  {
    icon: FileCheck2,
    title: 'Hassle-Free Insurance Advocacy',
    description:
      'From hail chalk inspections to meeting adjusters on-site, we document every detail so your storm claim is handled accurately.',
  },
  {
    icon: Hammer,
    title: 'Master Craftsmanship & Top Brands',
    description:
      'We install factory-certified GAF, Owens Corning, CertainTeed, and Carlisle systems backed by up to 25-year workmanship warranties.',
  },
  {
    icon: Sparkles,
    title: 'Spotless Magnetic Yard Cleanup',
    description:
      'We protect landscaping with heavy tarps and finish every project with a multi-pass magnetic nail sweep for family and pet safety.',
  },
];

export default function HomePage() {
  useSEO({
    title: 'Summit Roofing Pro | Expert Roofing Solutions in Dallas, TX',
    description:
      'Protect your home with Summit Roofing Pro in Dallas, Texas. Residential & commercial roof installation, repair, replacement, storm damage restoration, and seamless gutters.',
  });

  const featuredProjects = PROJECTS.slice(0, 6);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevLightbox = () =>
    setLightboxIndex((prev) => (prev === 0 ? featuredProjects.length - 1 : prev - 1));
  const nextLightbox = () =>
    setLightboxIndex((prev) => (prev === featuredProjects.length - 1 ? 0 : prev + 1));

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#111111] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-home.jpg"
            alt="Luxury American home in Dallas, Texas with a newly installed dark architectural shingle roof"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/85 to-[#111111]/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest shadow">
              <MapPin className="w-3.5 h-3.5" />
              <span>Dallas, Texas • Licensed & Insured Roofing Contractor</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-white">
              Protect Your Home With{' '}
              <span className="text-[#FFD500]">Expert Roofing Solutions</span>
            </h1>

            <p className="text-base sm:text-xl text-neutral-200 leading-relaxed max-w-2xl">
              Summit Roofing Pro delivers top-rated residential and commercial roof installations,
              storm damage restoration, and seamless gutters across Dallas-Fort Worth—backed by
              honest pricing and a 25-year workmanship warranty.
            </p>

            {/* Primary Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/estimate"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-base shadow-xl transition-all hover:-translate-y-0.5"
              >
                <span>Get Free Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#111111] hover:bg-neutral-100 font-extrabold text-base shadow-lg transition-all hover:-translate-y-0.5"
              >
                <span>Our Services</span>
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FFD500]" />
                <span>{SITE_CONFIG.whatsappNumberDisplay}</span>
              </a>
            </div>

            {/* Hero Mini Highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-300 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FFD500]" />
                Free Same-Week Inspections
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FFD500]" />
                24/7 Emergency Storm Tarping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FFD500]" />
                Direct WhatsApp Estimator Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="bg-[#FFD500] text-[#111111] border-y border-[#111111]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {SITE_CONFIG.trustStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-l-2 border-[#111111]/25 pl-4 first:border-l-0 first:pl-0"
              >
                <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wide leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roofing Services Overview */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Comprehensive Roofing Solutions"
            title="Full-Service Residential & Commercial Roofing"
            subtitle="From emergency leak repairs to full architectural shingle, metal, and TPO commercial systems—built right the first time."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROOFING_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-card hover:shadow-card-hover hover:border-[#111111] transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-neutral-100">
                  <img
                    src={service.image}
                    alt={`${service.title} in Dallas, TX`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111] text-[#FFD500] text-xs font-bold uppercase tracking-wider">
                    {service.shortTag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-[#111111] group-hover:text-black">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <Link
                      to={`/services#${service.id}`}
                      className="text-sm font-bold text-[#111111] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/estimate?service=${encodeURIComponent(service.title)}`}
                      className="px-3.5 py-2 rounded-lg bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] text-xs font-extrabold transition-colors"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#111111] hover:bg-neutral-800 text-white font-bold text-sm transition-colors"
            >
              <span>Explore All Service Specifications</span>
              <ArrowRight className="w-4 h-4 text-[#FFD500]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 sm:py-24 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                align="left"
                dark
                eyebrow="Why Summit Roofing Pro"
                title="Built on Texas Integrity, Backed by Real Warranties"
                subtitle="Choosing a roofing contractor shouldn't feel like a gamble. We combine certified installation teams, clear line-item estimates, and direct communication."
              />

              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="/images/about-team.jpg"
                  alt="Summit Roofing Pro Dallas roofing crew"
                  className="w-full h-72 object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-5 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-white">Dallas Local Crews</p>
                    <p className="text-xs text-[#FFD500]">Background-checked, uniformed & insured</p>
                  </div>
                  <Award className="w-8 h-8 text-[#FFD500]" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-[#1B1B1B] border border-white/10 hover:border-[#FFD500]/60 transition-colors space-y-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FFD500] text-[#111111] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Roofing Projects */}
      <section className="py-20 sm:py-24 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Recent Dallas Projects"
              title="Craftsmanship You Can See Across DFW"
              subtitle="Click any project photo to inspect materials, square footage, and completion timelines."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#111111] hover:bg-neutral-800 text-white font-bold text-sm shrink-0 self-start md:self-auto transition-colors"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#FFD500]" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-[#111111] transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 w-full overflow-hidden bg-neutral-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold shadow-lg">
                      <ZoomIn className="w-4 h-4" />
                      <span>Inspect Project</span>
                    </span>
                  </div>
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-[#111111]/90 text-[#FFD500] text-xs font-bold">
                    {project.category}
                  </span>
                </div>

                <div className="p-5 space-y-2 w-full">
                  <h3 className="font-display font-bold text-lg text-[#111111] group-hover:underline">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-neutral-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                      {project.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#111111]" />
                      {project.duration}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Homeowner Reviews"
            title="Trusted by Dallas Families & Business Owners"
            subtitle="Read what property owners across Plano, Frisco, Lakewood, and Irving say about working with Summit Roofing Pro."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="p-7 rounded-2xl bg-[#F7F7F5] border border-neutral-200 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#FFD500]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#FFD500] text-[#111111]" />
                      ))}
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-[#111111]">
                      {item.service}
                    </span>
                  </div>
                  <p className="text-neutral-800 text-base leading-relaxed font-medium">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-[#111111] text-sm">{item.name}</p>
                    <p className="text-xs text-neutral-500">{item.location}</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Verified Customer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Roofing & Estimate FAQs"
            subtitle="Clear answers about inspections, Texas hail claims, timelines, and warranties."
          />
          <div className="mt-12">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* Service Areas & Google Maps */}
      <ServiceAreasSection />

      {/* Contact CTA */}
      <ContactCTA />

      {/* Lightbox Modal for Featured Projects */}
      <LightboxModal
        project={lightboxIndex !== null ? featuredProjects[lightboxIndex] : null}
        onClose={closeLightbox}
        onPrev={prevLightbox}
        onNext={nextLightbox}
        hasMultiple={featuredProjects.length > 1}
      />
    </>
  );
}
