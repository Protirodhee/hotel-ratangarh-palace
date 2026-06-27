import { useEffect, useRef, useState } from 'react';
import { amenities } from '../data/hotel';
import {
  Utensils, Wifi, Car, Briefcase, DollarSign, ArrowUpDown,
  Tv2, Coffee, Shield, Monitor, Volume2, Shirt, Zap, Clock,
  Flame, Sunset
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  'Rooftop Restaurant': Sunset,
  'Multi-Cuisine Restaurant': Utensils,
  'Coffee Shop & Terrace': Coffee,
  'Outdoor Fireplace': Flame,
  'Free Wi-Fi': Wifi,
  'Air Conditioning': ArrowUpDown,
  'Flat-Screen TV': Tv2,
  'Electric Kettle': Coffee,
  'Room Safe': Shield,
  'Work Desk': Monitor,
  'Soundproofing': Volume2,
  'Free Private Parking': Car,
  '24-Hour Business Centre': Briefcase,
  'Meeting Rooms': Briefcase,
  'Currency Exchange': DollarSign,
  'Lift / Elevator': ArrowUpDown,
  'Daily Housekeeping': Shirt,
  'Power Backup': Zap,
  '24-Hour Front Desk': Clock,
};

export default function Amenities() {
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
      id="amenities"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-b from-heritage-surface via-heritage-bg to-heritage-surface"
      aria-labelledby="amenities-heading"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gold-500/5 blur-3xl rounded-full" />
        <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-gold-500/3 blur-2xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-800 ease-premium ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label mb-4">Facilities</p>
          <h2 id="amenities-heading" className="font-serif text-4xl lg:text-5xl xl:text-6xl text-ivory-100 font-light tracking-tight">
            Everything you need
          </h2>
          <div className="divider" />
          <p className="font-sans text-ivory-500 max-w-lg leading-relaxed text-sm">
            From free parking and currency exchange to a 24-hour business centre — the hotel is designed for guests who value practicality as much as comfort.
          </p>
        </div>

        {/* Amenity categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          {amenities.map((category, ci) => (
            <div
              key={category.category}
              className={`transition-all duration-700 ease-premium ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${ci * 120}ms` }}
            >
              <div className="flex items-center gap-3 mb-7 pb-3 border-b border-heritage-border">
                <div className="w-2 h-2 rounded-full bg-gold-400" />
                <h3 className="font-sans text-[10px] tracking-widest-3 text-gold-400 uppercase">
                  {category.category}
                </h3>
              </div>
              <ul className="space-y-5" role="list">
                {category.items.map(({ name, detail }) => {
                  const Icon = iconMap[name] || Briefcase;
                  return (
                    <li key={name} className="flex items-start gap-4 group">
                      <div className="w-8 h-8 rounded-full bg-heritage-card border border-heritage-border flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-gold-500/10 group-hover:border-gold-500/30 transition-all duration-400">
                        <Icon size={12} className="text-gold-400 group-hover:text-gold-300 transition-colors" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-sans text-sm text-ivory-200 leading-tight group-hover:text-ivory-100 transition-colors">{name}</p>
                        <p className="font-sans text-[11px] text-ivory-600 mt-1 leading-tight">{detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          className={`mt-12 pt-8 border-t border-heritage-border flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-700 delay-400 ease-premium {
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="font-sans text-sm text-ivory-600 max-w-md leading-relaxed">
            Additional services including airport transfer, laundry, and tour arrangements are available on request.
          </p>
          <a href="#contact" className="btn-secondary shrink-0">
            Enquire Now
          </a>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-heritage-border to-transparent" />
    </section>
  );
}
