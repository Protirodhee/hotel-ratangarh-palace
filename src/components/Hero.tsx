import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { heroSlides, hotel } from '../data/hotel';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

const SLIDE_INTERVAL = 7000;

interface SlideErrorState {
  [key: number]: boolean;
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [slideErrors, setSlideErrors] = useState<SlideErrorState>({});
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleSlideError = (index: number) => {
    setSlideErrors(prev => ({ ...prev, [index]: true }));
    if (index === current) {
      const nextIndex = (index + 1) % heroSlides.length;
      setCurrent(nextIndex);
    }
  };

  const visibleSlides = heroSlides.filter((_, i) => !slideErrors[i]);
  const currentVisualIndex = visibleSlides.length > 0
    ? Math.min(current, visibleSlides.length - 1)
    : 0;

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visibleSlides.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % visibleSlides.length);
    }, SLIDE_INTERVAL);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [visibleSlides.length]);

  const goTo = (i: number) => {
    setCurrent(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % visibleSlides.length);
    }, SLIDE_INTERVAL);
  };

  return (
    <section
      id="top"
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-heritage-bg"
      aria-label="Hotel hero — Ratangarh Palace Jaipur"
    >
      {/* Slides */}
      {visibleSlides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-premium ${
            i === currentVisualIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          aria-hidden={i !== currentVisualIndex}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: i === currentVisualIndex ? 'scale(1.03)' : 'scale(1.08)',
              transition: 'transform 10s ease-out',
            }}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            onError={() => handleSlideError(heroSlides.indexOf(slide))}
          />
        </div>
      ))}

      {/* Fallback background when all slides fail */}
      {visibleSlides.length === 0 && (
        <div className="absolute inset-0 bg-gradient-to-br from-heritage-surface via-heritage-bg to-heritage-surface">
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(176, 141, 87, 0.08) 0%, transparent 60%)'
          }} />
        </div>
      )}

      {/* Dark luxury overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-heritage-bg/30 via-heritage-bg/40 to-heritage-bg/70 z-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-heritage-bg/70 via-heritage-bg/20 to-heritage-bg/50 z-20" />

      {/* Subtle gold glow */}
      <div className="absolute inset-0 z-20" style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(176, 141, 87, 0.06) 0%, transparent 70%)'
      }} />

      {/* Content */}
      <div className="relative z-30 h-full flex flex-col justify-center px-6 lg:px-20 max-w-7xl mx-auto">
        <div
          className={`max-w-2xl transition-all duration-[1200ms] ease-premium ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Pre-title */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-gradient-to-r from-gold-400 to-transparent" />
              <div className="w-2 h-2 rounded-full bg-gold-400" />
            </div>
            <span className="section-label">
              Heritage Hotel · Central Jaipur
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif font-light text-ivory-50 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] mb-4 leading-[1.05] tracking-tight text-balance">
            Where Jaipur<br />
            <span className="text-gold italic">begins</span>
          </h1>

          {/* Sub-heading */}
          <p
            className={`font-sans text-ivory-400/80 text-base lg:text-lg max-w-lg leading-relaxed mt-6 mb-8 transition-all duration-[1400ms] delay-200 ease-premium {
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Heritage character. Rooftop dining. Central location.
            1.4 km from the Railway Station — every landmark within reach.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-[1600ms] delay-300 ease-premium ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Check Availability
            </a>
            <a
              href="#rooms"
              className="btn-secondary"
            >
              Explore Rooms
            </a>
          </div>

          {/* Ratings strip */}
          <div
            className={`flex items-center gap-8 mt-10 transition-all duration-[1800ms] delay-400 ease-premium {
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex gap-[3px]">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="w-3 h-3 inline-block" style={{
                    clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                    background: 'linear-gradient(180deg, #D4AF6A, #B08D57)'
                  }} />
                ))}
              </div>
              <span className="font-sans text-[11px] text-ivory-500 tracking-wider">3.9 · 545 Goibibo</span>
            </div>
            <span className="w-px h-4 bg-ivory-700" />
            <span className="font-sans text-[11px] text-ivory-500 tracking-wider">7.5 · Agoda</span>
          </div>
        </div>
      </div>

      {/* Slide dots */}
      {visibleSlides.length > 1 && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3" role="tablist" aria-label="Hero image slides">
          {visibleSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              role="tab"
              aria-selected={i === currentVisualIndex}
              aria-label={`Slide ${i + 1}`}
              className={`transition-all duration-500 ease-premium ${
                i === currentVisualIndex
                  ? 'w-10 h-1 bg-gold-400 rounded-full'
                  : 'w-1 h-1 rounded-full bg-ivory-600 hover:bg-ivory-400'
              }`}
            />
          ))}
        </div>
      )}

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('trust')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-12 right-8 lg:right-20 z-30 flex flex-col items-center gap-2.5 text-ivory-600 hover:text-ivory-300 transition-colors duration-400 group"
        aria-label="Scroll down"
      >
        <span className="font-sans text-[9px] tracking-widest uppercase writing-mode-vertical hidden lg:block">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
