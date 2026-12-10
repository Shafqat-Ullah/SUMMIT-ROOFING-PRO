import { useState, useMemo } from 'react';
import { MapPin, Clock, ZoomIn, Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { PROJECTS } from '../data/projects';
import LightboxModal from '../components/LightboxModal';
import ContactCTA from '../components/ContactCTA';

const CATEGORIES = [
  'All Projects',
  'Roof Installation',
  'Roof Replacement',
  'Roof Repair',
  'Commercial Roofing',
  'Storm Damage Repair',
  'Gutter Installation',
];

export default function ProjectsPage() {
  useSEO({
    title: 'Roofing Projects & Gallery | Summit Roofing Pro Dallas, TX',
    description:
      'Browse real residential and commercial roofing projects across Dallas, Plano, Frisco, McKinney, and Irving completed by Summit Roofing Pro.',
  });

  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const closeLightbox = () => setLightboxIndex(null);
  const prevLightbox = () =>
    setLightboxIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1));
  const nextLightbox = () =>
    setLightboxIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1));

  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 75% 25%, #FFD500 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
              Portfolio & Gallery
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Recent Roofing Projects Across Dallas-Fort Worth
            </h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Filter by service type and click any project to inspect full material specifications in
              our interactive lightbox.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 sm:py-20 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by roofing service"
            className="flex flex-wrap gap-2.5 pb-10"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#111111] text-[#FFD500] shadow-md'
                      : 'bg-white text-[#111111] border border-neutral-200 hover:border-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-[#111111] transition-all duration-300 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative h-64 w-full overflow-hidden bg-neutral-200 text-left"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} in ${project.location}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold shadow-lg">
                      <ZoomIn className="w-4 h-4" />
                      <span>Open Lightbox</span>
                    </span>
                  </div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111] text-[#FFD500] text-xs font-bold">
                    {project.category}
                  </span>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h2 className="font-display font-extrabold text-xl text-[#111111]">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-600 font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      <span>
                        {project.material} • {project.size}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1.5 text-neutral-700 font-bold">
                        <Clock className="w-3.5 h-3.5 text-[#FFD500] fill-[#111111]" />
                        {project.duration}
                      </span>
                      <Link
                        to={`/estimate?service=${encodeURIComponent(project.category)}`}
                        className="inline-flex items-center gap-1 text-[#111111] font-extrabold hover:underline"
                      >
                        <span>Quote Similar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />

      <LightboxModal
        project={lightboxIndex !== null ? filteredProjects[lightboxIndex] : null}
        onClose={closeLightbox}
        onPrev={prevLightbox}
        onNext={nextLightbox}
        hasMultiple={filteredProjects.length > 1}
      />
    </>
  );
}
