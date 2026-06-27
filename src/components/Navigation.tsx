import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { hotel } from '../data/hotel';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

const navLinks = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Restaurant', href: '#restaurant' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-premium ${
          scrolled
            ? 'glass-nav shadow-card'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="flex items-center justify-between h-[88px]">
            {/* Logo */}
            <a href="#top" className="flex flex-col group" aria-label="Hotel Ratangarh Palace — return to top">
              <span
                className={`font-serif text-xl tracking-wide transition-colors duration-500 ease-premium ${
                  scrolled ? 'text-gold-400' : 'text-ivory-100'
                }`}
              >
                Ratangarh Palace
              </span>
              <span
                className={`font-sans text-[9px] tracking-widest-3 uppercase mt-0.5 transition-colors duration-500 ease-premium ${
                  scrolled ? 'text-gold-500' : 'text-ivory-400'
                }`}
              >
                Jaipur, Rajasthan
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
              {navLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className={`relative font-sans text-[10px] tracking-widest uppercase transition-all duration-400 ease-premium py-1 group ${
                    activeSection === href.slice(1)
                      ? scrolled
                        ? 'text-gold-400'
                        : 'text-ivory-100'
                      : scrolled
                      ? 'text-ivory-500 hover:text-ivory-200'
                      : 'text-ivory-400 hover:text-ivory-100'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px transition-all duration-400 ease-premium ${
                      activeSection === href.slice(1)
                        ? 'w-full bg-gold-500'
                        : 'w-0 group-hover:w-full bg-gold-500'
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book Room
              </a>
              <a
                href={getCallUrl()}
                className="btn-secondary"
              >
                <Phone size={14} />
                Call
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              className={`lg:hidden p-2 transition-colors duration-400 ${
                scrolled || menuOpen ? 'text-ivory-100' : 'text-ivory-100'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-heritage-bg transition-all duration-700 ease-premium flex flex-col lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="px-6 pt-24 pb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        </div>

        <div className="flex flex-col justify-center flex-1 px-10 gap-2">
          {navLinks.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-4xl text-ivory-200 hover:text-gold-400 transition-all duration-500 ease-premium py-3 border-b border-heritage-border group"
              style={{
                opacity: 0,
                transform: 'translateX(-10px)',
                animation: menuOpen ? `slideIn 0.5s ease-premium forwards` : 'none',
                animationDelay: menuOpen ? `${i * 60 + 100}ms` : '0ms',
              } as React.CSSProperties}
            >
              <span className="group-hover:pl-4 transition-all duration-300">{label}</span>
            </a>
          ))}
          <style>{`
            @keyframes slideIn {
              to { opacity: 1; transform: translateX(0); }
            }
          `}</style>
        </div>

        <div className="px-10 pb-12 flex flex-col gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center"
            onClick={() => setMenuOpen(false)}
          >
            Book Room
          </a>
          <a
            href={getCallUrl()}
            className="btn-secondary justify-center"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} />
            Call Reception
          </a>
          <p className="text-ivory-600 text-[11px] font-sans text-center tracking-wider mt-2">
            {hotel.phone.landlineDisplay}
          </p>
        </div>
      </div>
    </>
  );
}
