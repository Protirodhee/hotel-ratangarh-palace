import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { hotel } from '../data/hotel';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
      const contact = document.getElementById('contact');
      if (contact) {
        const rect = contact.getBoundingClientRect();
        setAtContact(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden transition-all duration-500 ease-premium ${
        visible && !atContact ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
      aria-hidden={!visible || atContact}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      <div className="flex shadow-luxury">
        {/* Primary CTA - Book Room */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2.5 py-4.5 bg-gradient-to-r from-gold-500 to-gold-400 text-heritage-bg font-sans text-[11px] font-semibold tracking-widest uppercase active:from-gold-600 active:to-gold-500 transition-all duration-200"
          aria-label="Book Room"
        >
          Book Room
        </a>
        {/* Secondary CTA - Call Reception */}
        <a
          href={getCallUrl()}
          className="flex-1 flex items-center justify-center gap-2.5 py-4.5 bg-heritage-surface text-ivory-100 font-sans text-[11px] font-semibold tracking-widest uppercase border-t-2 border-gold-500 active:bg-heritage-card transition-all duration-200"
          aria-label="Call Reception"
        >
          <Phone size={16} />
          Call
        </a>
      </div>
    </div>
  );
}
