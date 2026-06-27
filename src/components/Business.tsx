import { useEffect, useRef, useState } from 'react';
import { Briefcase, Users, Monitor, Phone } from 'lucide-react';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

const offerings = [
  { icon: Monitor, title: '24-Hour Business Centre', desc: 'A fully equipped business centre available around the clock — printing, scanning, workstations, and administrative support.' },
  { icon: Users, title: 'Meeting Rooms', desc: 'Well-appointed meeting spaces for small board meetings, corporate briefings, and team gatherings. Catering available.' },
  { icon: Briefcase, title: 'Corporate Stays', desc: 'Competitive rates for extended corporate stays with breakfast, fast Wi-Fi, and proximity to Jaipur\'s business districts.' },
];

export default function Business() {
  const [visible, setVisible] = useState(false);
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
      id="business"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-heritage-surface"
      aria-labelledby="business-heading"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div
            className={`lg:col-span-5 transition-all duration-800 ease-premium ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-label mb-4">Business & Events</p>
            <h2 id="business-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl mb-6 leading-[1.1]">
              Your meeting room<br />in Jaipur
            </h2>
            <div className="divider" />
            <p className="body-text max-w-md mt-5 mb-10 leading-relaxed">
              Whether you need a private boardroom for the afternoon or a base for a week-long corporate visit, Hotel Ratangarh Palace provides the infrastructure and proximity you need.
            </p>
            <div className="flex gap-3">
              <a
                href={getWhatsAppUrl({ message: 'I would like to enquire about meeting room availability.' })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Enquire Now
              </a>
              <a
                href={getCallUrl()}
                className="btn-secondary"
              >
                <Phone size={14} />
                Call
              </a>
            </div>
          </div>

          {/* Feature cards */}
          <div
            className={`lg:col-span-7 space-y-4 transition-all duration-800 delay-200 ease-premium ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {offerings.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`group relative flex items-start gap-5 p-7 bg-heritage-card border border-heritage-border transition-all duration-600 ease-premium hover:border-gold-500/30 hover:shadow-card ${
                  visible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                {/* Gold accent on left */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/30 group-hover:bg-gold-500/20 transition-colors duration-400">
                  <Icon size={20} className="text-gold-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-ivory-100 mb-2 tracking-tight group-hover:text-gold-400 transition-colors duration-300">{title}</h3>
                  <p className="font-sans text-sm text-ivory-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
