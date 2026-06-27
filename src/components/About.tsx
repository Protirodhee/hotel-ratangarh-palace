import { useEffect, useRef, useState } from 'react';
import { MapPin, Building2, Coffee, Clock } from 'lucide-react';

const highlights = [
  { icon: Building2, value: '29', label: 'Air-Conditioned Rooms' },
  { icon: Coffee, value: '2', label: 'On-Site Restaurants' },
  { icon: MapPin, value: '1.4 km', label: 'Railway Station' },
  { icon: Clock, value: '24 hr', label: 'Front Desk & Business' },
];

export default function About() {
  const [visible, setVisible] = useState(false);
  const [mainImageError, setMainImageError] = useState(false);
  const [accentImageError, setAccentImageError] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-heritage-bg"
      aria-labelledby="about-heading"
    >
      {/* Ambient glow */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-gold-500/3 blur-2xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image composition */}
          <div
            className={`lg:col-span-6 relative transition-all duration-1000 ease-premium ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Decorative frame */}
            <div className="absolute -inset-4 border border-gold-500/20 rounded" />

            <div className="relative">
              {!mainImageError && (
                <div className="aspect-[4/5] overflow-hidden shadow-luxury">
                  <img
                    src="https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Architectural detail — Rajasthani heritage craftsmanship"
                    className="w-full h-full object-cover transition-transform duration-[10s] ease-out hover:scale-105"
                    loading="lazy"
                    onError={() => setMainImageError(true)}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-heritage-bg/60 via-transparent to-transparent" />
                </div>
              )}
            </div>

            {/* Offset accent image */}
            {!accentImageError && (
              <div className="absolute -bottom-10 -right-4 lg:-right-8 w-44 lg:w-52 aspect-square overflow-hidden shadow-luxury border border-gold-500/30">
                <img
                  src="https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Terrace area at the hotel"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={() => setAccentImageError(true)}
                />
                {/* Golden corner accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />
              </div>
            )}

            {/* Decorative accent */}
            <div className="absolute -left-6 top-1/3 w-px h-1/3 bg-gradient-to-b from-gold-500 to-transparent hidden lg:block" />
          </div>

          {/* Text */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 delay-200 ease-premium ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <p className="section-label mb-5">Our Story</p>
            <h2 id="about-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl mb-6 leading-[1.1]">
              A heritage heart<br />in the Pink City
            </h2>
            <div className="divider" />

            <div className="space-y-4 mt-6">
              <p className="body-text text-base leading-relaxed">
                Set near the historic Hathroi Fort in the calm residential neighbourhood of Banipark, Hotel Ratangarh Palace offers a different kind of Jaipur experience — one defined by comfort, character, and genuine hospitality.
              </p>
              <p className="body-text text-base leading-relaxed">
                With 29 air-conditioned rooms, a rooftop restaurant with city views, and a 24-hour business centre, the hotel serves leisure travellers, families, couples, and corporate guests equally well.
              </p>
            </div>

            {/* Key highlights */}
            <div className="grid grid-cols-2 gap-5 mt-10">
              {highlights.map(({ icon: Icon, value, label }, i) => (
                <div
                  key={label}
                  className={`group pl-5 py-3 border-l border-gold-500/40 transition-all duration-600 ease-premium ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${400 + i * 80}ms` }}
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <Icon size={16} className="text-gold-400" />
                    <p className="font-serif text-2xl text-gold-400 leading-tight">{value}</p>
                  </div>
                  <p className="font-sans text-[10px] text-ivory-500 tracking-wider uppercase mt-1 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
