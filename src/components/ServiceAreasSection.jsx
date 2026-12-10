import { MapPin, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import SectionHeading from './SectionHeading';

export default function ServiceAreasSection({ compact = false }) {
  return (
    <section className="py-20 bg-[#F7F7F5] border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Areas List */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Dallas-Fort Worth Coverage"
              title="Proudly Protecting Homes Across Dallas & North Texas"
              subtitle="Our local crews are stationed throughout the DFW Metroplex for fast roof inspections, storm tarping, and seamless project delivery."
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {SITE_CONFIG.serviceAreas.map((city) => (
                <div
                  key={city}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm font-semibold text-[#111111] shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFD500] fill-[#111111] shrink-0" />
                  <span>{city}, TX</span>
                </div>
              ))}
            </div>

            {!compact && (
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/estimate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-bold text-sm transition-all shadow-sm"
                >
                  <span>Schedule Free Local Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-neutral-800 text-white font-bold text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-[#FFD500]" />
                  <span>{SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </div>
            )}
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border-2 border-[#111111] shadow-card bg-white">
              <div className="bg-[#111111] text-white px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <MapPin className="w-4 h-4 text-[#FFD500] shrink-0" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Dallas,TX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#FFD500] hover:underline shrink-0"
                >
                  Open Maps
                </a>
              </div>
              <div className="relative h-80 sm:h-96 w-full bg-neutral-200">
                <iframe
                  title="Summit Roofing Pro Dallas Texas Service Area Map"
                  src="https://www.google.com/maps?q=Dallas,TX&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
