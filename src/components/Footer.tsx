import { Phone, MapPin, Clock, Instagram, ChevronUp } from 'lucide-react';
import { hotel } from '../data/hotel';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

const quickLinks = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Restaurant', href: '#restaurant' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-heritage-surface text-ivory-300 overflow-hidden" role="contentinfo">
      {/* Premium decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      <div className="absolute top-0 left-1/3 w-64 h-64 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gold-500/3 blur-2xl rounded-full pointer-events-none" />

      {/* Pre-footer CTA strip */}
      <div className="relative border-b border-heritage-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <p className="section-label mb-4">Ready to visit?</p>
            <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-ivory-50 font-light tracking-tight">
              Reserve your stay<br className="hidden lg:block" /> in Jaipur
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Check Availability
            </a>
            <a
              href={getCallUrl()}
              className="btn-secondary"
            >
              <Phone size={14} />
              Call Reception
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-20 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="font-serif text-2xl text-gold-400 tracking-wide">Ratangarh Palace</h3>
              <p className="font-sans text-[9px] tracking-widest-3 text-gold-500 uppercase mt-1">Jaipur, Rajasthan</p>
            </div>
            <p className="font-sans text-sm text-ivory-500 leading-relaxed mb-8">
              Heritage-style hospitality in central Jaipur. 29 rooms, rooftop dining, business facilities — the city at your doorstep.
            </p>
            <a
              href={hotel.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 transition-all duration-400"
              aria-label="Hotel Ratangarh Palace on Instagram"
            >
              <div className="w-9 h-9 rounded-full bg-heritage-card border border-heritage-border flex items-center justify-center group-hover:bg-gold-500/10 group-hover:border-gold-500/30 transition-all duration-300">
                <Instagram size={14} className="text-ivory-400 group-hover:text-gold-400" />
              </div>
              <span className="font-sans text-xs text-ivory-500 group-hover:text-gold-400">@_ratangarhpalace_</span>
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest-3 text-gold-400 uppercase mb-6">Contact</h4>
            <ul className="space-y-5 font-sans text-sm">
              <li className="flex items-start gap-3 group">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold-500/70 group-hover:text-gold-400 transition-colors" />
                <span className="leading-relaxed text-[13px] text-ivory-500 group-hover:text-ivory-300 transition-colors">{hotel.fullAddress}</span>
              </li>
              <li>
                <a
                  href={getCallUrl()}
                  className="flex items-center gap-3 group"
                >
                  <Phone size={14} className="text-gold-500/70 group-hover:text-gold-400 transition-colors" />
                  <span className="text-[13px] text-ivory-500 group-hover:text-gold-400 transition-colors">{hotel.phone.landlineDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${hotel.phone.mobile.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 group"
                >
                  <Phone size={14} className="text-gold-500/70 group-hover:text-gold-400 transition-colors" />
                  <span className="text-[13px] text-ivory-500 group-hover:text-gold-400 transition-colors">{hotel.phone.mobileDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest-3 text-gold-400 uppercase mb-6">Hours</h4>
            <ul className="space-y-5 font-sans text-sm">
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 text-gold-500/70" />
                <div>
                  <p className="text-ivory-300 mb-0.5 text-[13px]">Check-in</p>
                  <p className="text-ivory-500 text-[13px]">{hotel.checkIn}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 text-gold-500/70" />
                <div>
                  <p className="text-ivory-300 mb-0.5 text-[13px]">Check-out</p>
                  <p className="text-ivory-500 text-[13px]">{hotel.checkOut}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 text-gold-500/70" />
                <div>
                  <p className="text-ivory-300 mb-0.5 text-[13px]">Front Desk</p>
                  <p className="text-ivory-500 text-[13px]">24 hours</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest-3 text-gold-400 uppercase mb-6">Explore</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-sans text-[13px] text-ivory-500 hover:text-gold-400 transition-colors duration-400 hover:pl-1"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-heritage-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-ivory-600">
            © {new Date().getFullYear()} Hotel Ratangarh Palace. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 font-sans text-[10px] text-ivory-500 hover:text-gold-400 transition-colors duration-400 tracking-widest uppercase"
            aria-label="Scroll to top"
          >
            Back to top
            <ChevronUp size={12} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
