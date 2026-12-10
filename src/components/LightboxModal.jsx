import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Layers, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LightboxModal({ project, onClose, onPrev, onNext, hasMultiple }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onPrev, onNext, hasMultiple]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#111111] text-white rounded-2xl overflow-hidden border border-white/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FFD500] text-white hover:text-[#111111] flex items-center justify-center transition-colors border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Stage */}
        <div className="lg:col-span-8 relative bg-black flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full max-h-[75vh] object-cover"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FFD500] text-white hover:text-[#111111] flex items-center justify-center transition-colors border border-white/20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FFD500] text-white hover:text-[#111111] flex items-center justify-center transition-colors border border-white/20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Project Details Sidebar */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#151515]">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white leading-snug">
              {project.title}
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed">{project.summary}</p>

            <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
              <div className="flex items-center gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-[#FFD500] shrink-0" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-300">
                <Layers className="w-4 h-4 text-[#FFD500] shrink-0" />
                <span>
                  {project.material} ({project.size})
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-300">
                <Clock className="w-4 h-4 text-[#FFD500] shrink-0" />
                <span>Completed in {project.duration}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <Link
              to={`/estimate?service=${encodeURIComponent(project.category)}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-bold text-sm transition-colors"
            >
              <span>Request Similar Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
