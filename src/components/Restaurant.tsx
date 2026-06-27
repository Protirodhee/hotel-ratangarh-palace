import { useEffect, useRef, useState } from 'react';
import { Music2, Sunset, UtensilsCrossed, Wine } from 'lucide-react';

const features = [
  { icon: UtensilsCrossed, title: 'Italian & Local Cuisine', desc: 'Authentic Rajasthani dishes and Italian cuisine prepared daily.' },
  { icon: Sunset, title: 'Panoramic City Views', desc: 'Dine above the rooftops with views across Jaipur\'s skyline.' },
  { icon: Wine, title: 'Cocktails & High Tea', desc: 'Brunch through late cocktails on the rooftop terrace.' },
  { icon: Music2, title: 'Live Music Events', desc: 'Periodic live music evenings create a unique atmosphere.' },
];

export default function Restaurant() {
  const [visible, setVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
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
      id="restaurant"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-heritage-bg"
      aria-labelledby="restaurant-heading"
    >
      {/* Ambient glow */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-gold-500/3 blur-2xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section header */}
        <div
          className={`text-center mb-10 transition-all duration-800 ease-premium {
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label mb-4">Dining</p>
          <h2 id="restaurant-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
            Above the Pink City
          </h2>
          <div className="divider mx-auto" />
        </div>

        {/* Main visual + description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 mb-10">
          {/* Large image */}
          {!imageError && (
            <div
              className={`lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[580px] overflow-hidden transition-all duration-1000 ease-premium ${
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <div className="relative w-full h-full">
                <img
                  src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Rooftop restaurant dining with city views"
                  className="w-full h-full object-cover transition-transform duration-[10s] ease-out hover:scale-105"
                  loading="lazy"
                  onError={() => setImageError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-heritage-bg/60 via-transparent to-transparent" />
              </div>
            </div>
          )}

          {/* Premium dark text panel */}
          <div
            className={`relative overflow-hidden transition-all duration-1000 delay-200 ease-premium ${
              imageError ? 'lg:col-span-12' : 'lg:col-span-5'
            } ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-heritage-surface p-10 lg:p-14 xl:p-16 h-full flex flex-col justify-center border border-heritage-border">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

              <p className="section-label mb-5">Rooftop Restaurant</p>
              <h3 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-ivory-100 font-light mb-6 leading-[1.1]">
                Where the evening begins
              </h3>
              <div className="w-16 h-px bg-gradient-to-r from-gold-500 to-transparent mb-6" />

              <p className="font-sans text-ivory-500 leading-relaxed mb-6 text-sm lg:text-base">
                Open to all guests and walk-in diners, the rooftop restaurant is the hotel's most celebrated space. Perched above the roofline with city views in every direction.
              </p>
              <p className="font-sans text-ivory-600 leading-relaxed text-sm">
                The kitchen serves Italian favourites alongside traditional Rajasthani dishes — a rare pairing that makes the restaurant a destination in its own right.
              </p>

              <div className="mt-10 border-t border-heritage-border pt-8">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-serif text-2xl text-gold-400">2</p>
                    <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Restaurants On-Site</p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl text-gold-400">All Day</p>
                    <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Brunch to Cocktails</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`group relative overflow-hidden bg-heritage-card border border-heritage-border p-8 transition-all duration-700 ease-premium hover:border-gold-500/30 hover:shadow-card ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${350 + i * 80}ms` }}
            >
              {/* Gold accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mb-5 border border-gold-500/30 group-hover:bg-gold-500/20 transition-colors duration-500">
                <Icon size={18} className="text-gold-400" aria-hidden="true" />
              </div>
              <h4 className="font-serif text-lg text-ivory-100 mb-2 group-hover:text-gold-400 transition-colors duration-300">{title}</h4>
              <p className="font-sans text-sm text-ivory-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Second restaurant note */}
        <div
          className={`mt-10 p-7 border border-heritage-border bg-heritage-card flex flex-col sm:flex-row items-start sm:items-center gap-5 transition-all duration-700 delay-600 ease-premium ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/30">
            <UtensilsCrossed size={16} className="text-gold-400" />
          </div>
          <p className="font-sans text-sm text-ivory-500 leading-relaxed">
            <span className="text-ivory-200 font-medium">Also on-site:</span> A second restaurant with Italian and local cuisine, coffee shop, and outdoor terrace — open throughout the day.
          </p>
        </div>
      </div>
    </section>
  );
}
