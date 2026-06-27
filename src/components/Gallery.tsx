import { useEffect, useRef, useState } from 'react';
import { galleryImages } from '../data/hotel';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))];

interface ImageErrorState {
  [src: string]: boolean;
}

export default function Gallery() {
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<ImageErrorState>({});
  const [lightboxImageError, setLightboxImageError] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleImageError = (src: string) => {
    setImageErrors(prev => ({ ...prev, [src]: true }));
  };

  const filtered = (filter === 'All' ? galleryImages : galleryImages.filter((img) => img.category === filter))
    .filter(img => !imageErrors[img.src]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    setLightboxImageError(false);
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((l) => l !== null ? (l + 1) % filtered.length : null);
      if (e.key === 'ArrowLeft') setLightbox((l) => l !== null ? (l - 1 + filtered.length) % filtered.length : null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, filtered.length]);

  return (
    <>
      <section
        id="gallery"
        ref={ref}
        className="relative py-16 lg:py-24 overflow-hidden bg-heritage-surface"
        aria-labelledby="gallery-heading"
      >
        <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
          {/* Header */}
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 transition-all duration-800 ease-premium {
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <p className="section-label mb-4">Gallery</p>
              <h2 id="gallery-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
                The property
              </h2>
              <div className="divider" />
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  role="tab"
                  aria-selected={filter === cat}
                  className={`font-sans text-[10px] tracking-widest uppercase px-5 py-2.5 transition-all duration-400 ease-premium ${
                    filter === cat
                      ? 'bg-gold-500 text-heritage-bg'
                      : 'bg-heritage-card text-ivory-500 border border-heritage-border hover:border-gold-500/40 hover:text-ivory-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((img, i) => (
              <div
                key={img.src}
                className={`break-inside-avoid cursor-pointer overflow-hidden group relative transition-all duration-600 ease-premium ${
                  visible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
                onClick={() => setLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`View ${img.alt}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setLightbox(i); }}
              >
                <div className="relative overflow-hidden bg-heritage-card border border-heritage-border hover:border-gold-500/30 transition-all duration-500">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.03]"
                    style={{ aspectRatio: img.span === 'tall' ? '3/4' : img.span === 'large' ? '16/9' : '4/3' }}
                    loading="lazy"
                    onError={() => handleImageError(img.src)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-heritage-bg/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Gold accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category badge */}
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <span className="font-sans text-[9px] text-ivory-50 tracking-widest uppercase bg-heritage-bg/80 backdrop-blur-sm px-3 py-1.5 border border-gold-500/20">
                      {img.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-heritage-bg/98 backdrop-blur-md flex items-center justify-center p-4 lg:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Accent lines */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

          <button
            className="absolute top-6 right-6 lg:top-8 lg:right-8 w-12 h-12 flex items-center justify-center text-ivory-400 hover:text-ivory-100 transition-colors duration-300 group"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X size={22} className="group-hover:scale-110 transition-transform" />
          </button>

          <button
            className="absolute left-4 lg:left-8 w-14 h-14 flex items-center justify-center text-ivory-400 group-hover:text-ivory-100 transition-colors duration-300"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => l !== null ? (l - 1 + filtered.length) % filtered.length : null); }}
            aria-label="Previous image"
          >
            <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
          </button>

          <button
            className="absolute right-4 lg:right-8 w-14 h-14 flex items-center justify-center text-ivory-400 group-hover:text-ivory-100 transition-colors duration-300"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => l !== null ? (l + 1) % filtered.length : null); }}
            aria-label="Next image"
          >
            <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {!lightboxImageError ? (
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain shadow-luxury border border-gold-500/10"
              onClick={(e) => e.stopPropagation()}
              onError={() => setLightboxImageError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 text-ivory-500">
              <p className="font-sans text-sm">Image unavailable</p>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((l) => l !== null ? (l + 1) % filtered.length : null); }}
                className="btn-secondary"
              >
                Next Image
              </button>
            </div>
          )}

          <div className="absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 text-center bg-heritage-surface/80 backdrop-blur-sm px-6 py-3 border border-gold-500/20">
            <p className="font-sans text-[10px] text-gold-400 tracking-widest uppercase">
              {lightbox + 1} / {filtered.length}
            </p>
            <p className="font-sans text-[11px] text-ivory-400 mt-1 max-w-md">
              {filtered[lightbox].alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
