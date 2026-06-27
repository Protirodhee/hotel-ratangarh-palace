import { useEffect, useRef, useState, FormEvent } from 'react';
import { hotel } from '../data/hotel';
import { Phone, MapPin, Clock, Send } from 'lucide-react';
import { getWhatsAppUrl, getCallUrl } from '../utils/whatsapp';

interface FormState {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  rooms: string;
  message: string;
}

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState<FormState>({ name: '', phone: '', checkIn: '', checkOut: '', rooms: '1', message: '' });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Hello, I would like to enquire about availability.\n\nName: ${form.name}\nPhone: ${form.phone}${form.checkIn ? `\nCheck-in: ${form.checkIn}` : ''}${form.checkOut ? `\nCheck-out: ${form.checkOut}` : ''}${form.rooms ? `\nRooms: ${form.rooms}` : ''}${form.message ? `\n\nMessage: ${form.message}` : ''}`;
    const whatsappUrl = `https://wa.me/${hotel.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const inputClass = 'w-full font-sans text-sm bg-heritage-card border border-heritage-border px-5 py-3.5 text-ivory-200 placeholder-ivory-600 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all duration-400';
  const labelClass = 'block font-sans text-[10px] tracking-widest uppercase text-ivory-500 mb-2';

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-b from-heritage-surface to-heritage-bg"
      aria-labelledby="contact-heading"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold-500/3 blur-2xl rounded-full pointer-events-none" />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-800 ease-premium {
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label mb-4">Get in Touch</p>
          <h2 id="contact-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
            Plan your stay
          </h2>
          <div className="divider" />
          <p className="body-text max-w-lg mt-4 leading-relaxed">
            Contact us directly for availability, rates, and enquiries. Booking directly with the hotel ensures the best service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Enquiry form */}
          <div
            className={`lg:col-span-7 transition-all duration-800 ease-premium ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-heritage-card border border-heritage-border p-8 lg:p-10">
              <h3 className="font-serif text-xl text-ivory-100 mb-6">Send Enquiry</h3>
              <p className="font-sans text-sm text-ivory-500 mb-8">Fill in your details and our team will get back to you shortly.</p>

              <form onSubmit={handleSubmit} noValidate aria-label="Room enquiry form" className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="+91 XXXXX XXXXX"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="checkIn" className={labelClass}>Check-In Date</label>
                    <input
                      id="checkIn"
                      name="checkIn"
                      type="date"
                      value={form.checkIn}
                      onChange={handleChange}
                      className={inputClass}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label htmlFor="checkOut" className={labelClass}>Check-Out Date</label>
                    <input
                      id="checkOut"
                      name="checkOut"
                      type="date"
                      value={form.checkOut}
                      onChange={handleChange}
                      className={inputClass}
                      min={form.checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rooms" className={labelClass}>Number of Rooms</label>
                  <select
                    id="rooms"
                    name="rooms"
                    value={form.rooms}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n} Room{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Special Requests</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    placeholder="Room preferences, special occasions, meeting room requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={!form.name || !form.phone}
                  className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send size={13} />
                  Send Enquiry
                </button>
                <p className="font-sans text-[11px] text-ivory-600 text-center mt-4">
                  We respond to all enquiries within a few hours.
                </p>
              </form>
            </div>
          </div>

          {/* Contact info */}
          <div
            className={`lg:col-span-5 transition-all duration-800 delay-200 ease-premium ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-5">
              {/* Call CTA */}
              <div className="relative overflow-hidden bg-heritage-card p-8 border border-heritage-border">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

                <p className="section-label mb-4">Fastest Response</p>
                <p className="font-sans text-sm text-ivory-500 mb-8 leading-relaxed">
                  For immediate availability or to speak with our team, call us directly.
                </p>
                <a
                  href={getCallUrl()}
                  className="flex items-center gap-4 group mb-5 pb-5 border-b border-heritage-border"
                  aria-label={`Call reception at ${hotel.phone.landlineDisplay}`}
                >
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 transition-colors duration-400">
                    <Phone size={15} className="text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-ivory-100 leading-tight group-hover:text-gold-400 transition-colors">{hotel.phone.landlineDisplay}</p>
                    <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Reception — 24 hours</p>
                  </div>
                </a>
                <a
                  href={`tel:${hotel.phone.mobile.replace(/\s/g, '')}`}
                  className="flex items-center gap-4 group"
                  aria-label={`Call reservations at ${hotel.phone.mobileDisplay}`}
                >
                  <div className="w-12 h-12 rounded-full bg-heritage-surface border border-heritage-border flex items-center justify-center shrink-0 group-hover:bg-gold-500/10 group-hover:border-gold-500/30 transition-all duration-400">
                    <Phone size={15} className="text-ivory-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-ivory-100 leading-tight group-hover:text-gold-400 transition-colors">{hotel.phone.mobileDisplay}</p>
                    <p className="font-sans text-[10px] text-ivory-600 mt-1 tracking-wider uppercase">Reservations line</p>
                  </div>
                </a>
              </div>

              {/* Address */}
              <div className="p-7 border border-heritage-border bg-heritage-card">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 mt-0.5 border border-gold-500/30">
                    <MapPin size={14} className="text-gold-400" aria-hidden="true" />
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
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Check-in / out */}
              <div className="p-7 border border-heritage-border bg-heritage-card">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 mt-0.5 border border-gold-500/30">
                    <Clock size={14} className="text-gold-400" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-2 gap-8 w-full">
                    <div>
                      <p className="font-sans text-[10px] tracking-widest uppercase text-ivory-500 mb-2">Check-in</p>
                      <p className="font-serif text-xl text-ivory-100">{hotel.checkIn}</p>
                    </div>
                    <div>
                      <p className="font-sans text-[10px] tracking-widest uppercase text-ivory-500 mb-2">Check-out</p>
                      <p className="font-serif text-xl text-ivory-100">{hotel.checkOut}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
