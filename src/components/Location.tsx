import { useEffect, useRef, useState } from 'react';
import { attractions, hotel } from '../data/hotel';
import { MapPin, Navigation, Train, Plane, Phone } from 'lucide-react';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

export default function Location() {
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
      id="location"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-b from-heritage-bg via-heritage-surface to-heritage-bg"
      aria-labelledby="location-heading"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-gold-500/3 blur-2xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-800 ease-premium {
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label mb-4">Location</p>
          <h2 id="location-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
            The centre of everything
          </h2>
          <div className="divider" />
          <p className="body-text max-w-xl mt-4 leading-relaxed">
            Situated in Banipark — Jaipur's most convenient residential neighbourhood for travellers. Calm streets, safe surroundings, and every major attraction within a short drive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Attractions */}
          <div
            className={`lg:col-span-5 transition-all duration-800 ease-premium ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-heritage-border">
              <div className="w-2 h-2 rounded-full bg-gold-400" />
              <h3 className="font-sans text-[10px] tracking-widest-3 text-gold-400 uppercase">
                Distance from Hotel
              </h3>
            </div>

            <ul className="space-y-0 divide-y divide-heritage-border" role="list">
              {attractions.map(({ name, distance, time }) => (
                <li key={name} className="flex items-center justify-between py-4 group hover:bg-heritage-card/50 -mx-3 px-3 transition-all duration-300 rounded">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-heritage-card border border-heritage-border flex items-center justify-center group-hover:bg-gold-500/10 group-hover:border-gold-500/30 transition-all duration-300">
                      <MapPin size={10} className="text-gold-400" aria-hidden="true" />
                    </div>
                    <span className="font-sans text-sm text-ivory-300 group-hover:text-ivory-100 transition-colors">{name}</span>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <span className="font-serif text-sm text-ivory-100 block leading-tight">{distance}</span>
                    <span className="font-sans text-[10px] text-ivory-500">{time}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Transport highlights */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="relative overflow-hidden bg-heritage-card p-6 text-center border border-heritage-border">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
                <Train size={16} className="text-gold-400 mx-auto mb-3" aria-hidden="true" />
                <p className="font-serif text-2xl text-gold-400">1.4 km</p>
                <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Railway Station</p>
              </div>
              <div className="relative overflow-hidden bg-heritage-card p-6 text-center border border-heritage-border">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
                <Plane size={16} className="text-gold-400 mx-auto mb-3" aria-hidden="true" />
                <p className="font-serif text-2xl text-gold-400">25 min</p>
                <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Jaipur Airport</p>
              </div>
            </div>

            {/* Address */}
            <div className="mt-6 p-6 border border-heritage-border bg-heritage-card">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 mt-0.5 border border-gold-500/30">
                  <Navigation size={14} className="text-gold-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-ivory-500 mb-2">Address</p>
                  <p className="font-sans text-sm text-ivory-300 leading-relaxed">{hotel.fullAddress}</p>
                  <a
                    href={hotel.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 font-sans text-[10px] text-gold-400 hover:text-gold-300 tracking-widest uppercase border-b border-gold-500/30 pb-0.5 transition-colors duration-300"
                  >
                    <MapPin size={10} />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Quick contact */}
            <div className="mt-6 flex gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center text-center"
              >
                Enquire Now
              </a>
              <a
                href={getCallUrl()}
                className="btn-secondary flex-1 justify-center text-center"
              >
                <Phone size={14} />
                Call
              </a>
            </div>
          </div>

          {/* Map embed */}
          <div
            className={`lg:col-span-7 transition-all duration-800 delay-200 ease-premium ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative overflow-hidden border border-heritage-border shadow-card">
              <div className="relative w-full" style={{ paddingBottom: '60%' }}>
                <iframe
                  title="Hotel Ratangarh Palace location on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.032!2d75.80183!3d26.92265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db52ea76c398d%3A0xe46669cc91e396ad!2sHotel%20Ratangarh%20Palace!5e0!3m2!1sen!2sin!4v1719400000000!5m2!1sen!2sin"
                  className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-80"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Map showing Hotel Ratangarh Palace in Jaipur"
                />
              </div>
              {/* Gold accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />
            </div>

            {/* Context */}
            <div className="mt-6 grid grid-cols-3 gap-5">
              {[
                { label: 'Safe Neighbourhood', detail: 'Residential, family-friendly' },
                { label: 'Free Parking', detail: 'Private on-site parking' },
                { label: 'Metro & Bus', detail: 'Sindhi Camp 1.7 km' },
              ].map(({ label, detail }) => (
                <div key={label} className="py-4" style={{ borderTop: '2px solid', borderImage: 'linear-gradient(to right, #B08D57, #D4AF6A) 1' }}>
                  <p className="font-sans text-[11px] font-medium text-ivory-200 leading-tight mb-1">{label}</p>
                  <p className="font-sans text-[10px] text-ivory-500 leading-tight">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
