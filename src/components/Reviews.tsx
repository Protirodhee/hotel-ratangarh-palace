import { useEffect, useRef, useState } from 'react';
import { reviews, hotel } from '../data/hotel';
import { Quote } from 'lucide-react';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-[3px]" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`inline-block w-2.5 h-2.5`}
          style={{
            clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
            background: i < rating
              ? 'linear-gradient(180deg, #D4AF6A, #B08D57)'
              : '#252A31',
          }}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-heritage-bg"
      aria-labelledby="reviews-heading"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        {/* Header */}
        <div
          className={`text-center max-w-xl mx-auto mb-10 transition-all duration-800 ease-premium {
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label mb-4">Guest Experiences</p>
          <h2 id="reviews-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
            What guests say
          </h2>
          <div className="divider mx-auto" />
          <p className="body-text mt-4 text-sm leading-relaxed">
            All reviews are verified stays from Goibibo, TripAdvisor, and Trip.com.
          </p>
        </div>

        {/* Rating summary */}
        <div
          className={`grid grid-cols-3 max-w-2xl mx-auto mb-10 overflow-hidden bg-heritage-card border border-heritage-border shadow-card transition-all duration-700 delay-100 ease-premium {
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {Object.values(hotel.ratings).map((r, i) => (
            <div
              key={r.label}
              className={`text-center py-8 px-4 relative ${i < 2 ? 'border-r border-heritage-border' : ''}`}
            >
              <p className="font-serif text-4xl text-gold-400 mb-1">{r.score}</p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-ivory-500 mt-2">{r.label}</p>
              <p className="font-sans text-[11px] text-ivory-600 mt-1">{r.reviews.toLocaleString()} reviews</p>
            </div>
          ))}
        </div>

        {/* Review grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <blockquote
              key={review.id}
              className={`relative overflow-hidden bg-heritage-card border border-heritage-border p-8 transition-all duration-700 ease-premium hover:border-gold-500/30 hover:shadow-card ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Gold accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

              <Quote
                size={24}
                className="absolute top-7 right-7 text-gold-500/20"
                aria-hidden="true"
              />
              <StarRating rating={review.rating} />
              <p className="font-sans text-sm text-ivory-300 leading-relaxed mt-5 mb-8 relative z-10 italic">
                "{review.text}"
              </p>
              <footer className="flex items-center justify-between border-t border-heritage-border pt-5">
                <cite className="not-italic font-sans text-[11px] text-ivory-500 tracking-wide">
                  {review.author}
                </cite>
                <span className="font-sans text-[9px] tracking-widest uppercase text-gold-400 bg-gold-500/10 px-2.5 py-1 border border-gold-500/20">
                  {review.source}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* External links */}
        <div
          className={`mt-10 text-center transition-all duration-700 delay-500 ease-premium {
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="font-sans text-sm text-ivory-500 mb-5">
            Read all guest reviews on your preferred platform.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Read on Goibibo', url: 'https://www.goibibo.com/hotels/review-of-ratangarh-palace-hotel-in-jaipur-693777011819254394' },
              { label: 'Read on TripAdvisor', url: 'https://www.tripadvisor.com/Hotel_Review-g304555-d19114309-Reviews-Hotel_Ratangarh_Palace-Jaipur_Jaipur_District_Rajasthan.html' },
              { label: 'Read on Agoda', url: 'https://www.agoda.com/hotel-ratangarh-palace/hotel/jaipur-in.html' },
            ].map(({ label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[10px] tracking-widest uppercase text-ivory-400 bg-heritage-card border border-heritage-border px-5 py-3 transition-all duration-400 hover:border-gold-500/40 hover:text-ivory-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
