import { useEffect, useRef, useState } from 'react';
import { MapPin, Award, Wifi, Car } from 'lucide-react';
import { hotel } from '../data/hotel';

const stats = [
  { icon: Award, value: '3-Star', label: 'Heritage Hotel' },
  { icon: MapPin, value: '1.4 km', label: 'From Railway Station' },
  { icon: Wifi, value: 'Free', label: 'High-Speed Wi-Fi' },
  { icon: Car, value: 'Free', label: 'Private Parking' },
];

export default function TrustBar() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="trust"
      ref={ref}
      className="relative bg-heritage-surface overflow-hidden"
      aria-label="Hotel key features"
    >
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 100% 60% at 50% 50%, rgba(176, 141, 87, 0.03) 0%, transparent 70%)'
      }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-heritage-border">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={i}
              className={`flex items-center gap-5 py-10 lg:py-12 px-6 lg:px-10 transition-all duration-800 ease-premium group {
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-500">
                <Icon size={20} className="text-gold-400" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif text-xl text-ivory-100 leading-tight">{value}</p>
                <p className="font-sans text-[10px] text-ivory-500 mt-1 tracking-wider uppercase">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ratings row */}
        <div className="py-8 flex flex-wrap items-center justify-center gap-10 lg:gap-16 border-t border-heritage-border">
          {Object.values(hotel.ratings).map((r) => (
            <div key={r.label} className="flex items-center gap-4">
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-2xl text-gold-400">{r.score}</span>
                <span className="font-sans text-[10px] text-ivory-500">/{r.total}</span>
              </div>
              <div className="h-8 w-px bg-heritage-border" />
              <div className="flex flex-col">
                <span className="font-sans text-[11px] text-ivory-400">{r.reviews.toLocaleString()}</span>
                <span className="font-sans text-[9px] text-ivory-600 tracking-wider uppercase">{r.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
