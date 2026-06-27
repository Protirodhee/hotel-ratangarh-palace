import { useEffect, useRef, useState } from 'react';
import { rooms } from '../data/hotel';
import { BedDouble, Move, Eye, X } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface ImageErrorState {
  [roomId: string]: boolean;
}

export default function Rooms() {
  const [visible, setVisible] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);
  const [imageErrors, setImageErrors] = useState<ImageErrorState>({});
  const [modalImageError, setModalImageError] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedRoom ? 'hidden' : '';
    setModalImageError(false);
    return () => { document.body.style.overflow = ''; };
  }, [selectedRoom]);

  return (
    <>
      <section
        id="rooms"
        ref={ref}
        className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-b from-heritage-bg via-heritage-surface to-heritage-bg"
        aria-labelledby="rooms-heading"
      >
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold-500/3 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
          {/* Section header */}
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 transition-all duration-800 ease-premium {
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="max-w-xl">
              <p className="section-label mb-4">Accommodation</p>
              <h2 id="rooms-heading" className="display-heading text-4xl lg:text-5xl xl:text-6xl">
                Your room in Jaipur
              </h2>
              <div className="divider" />
              <p className="body-text mt-4 text-base leading-relaxed">
                Six room configurations — from the cosy Comfort Room to the full-scale Suite. Every room has city views, air conditioning, and free Wi-Fi.
              </p>
            </div>
          </div>

          {/* Room grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room, i) => (
              <article
                key={room.id}
                className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ease-premium ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
                onClick={() => setSelectedRoom(room)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${room.name}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedRoom(room); }}
              >
                <div className="relative bg-heritage-card border border-heritage-border hover:border-gold-500/30 hover:shadow-card-hover overflow-hidden transition-all duration-500">
                  {/* Image */}
                  {!imageErrors[room.id] && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={room.image}
                        alt={`${room.name} — ${room.view}`}
                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-105"
                        loading="lazy"
                        onError={() => setImageErrors(prev => ({ ...prev, [room.id]: true }))}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-heritage-bg/80 via-heritage-bg/30 to-transparent group-hover:from-heritage-bg/50 transition-all duration-500" />

                      {/* Gold accent line */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                      {/* View badge */}
                      <div className="absolute top-4 left-4">
                        <span className="font-sans text-[9px] tracking-widest uppercase bg-heritage-bg/80 backdrop-blur-sm text-gold-300 px-3 py-1.5 border border-gold-500/20">
                          {room.view}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 lg:p-7">
                    <h3 className="font-serif text-xl text-ivory-100 mb-3 group-hover:text-gold-400 transition-colors duration-300">{room.name}</h3>

                    <div className="flex items-center gap-4 mb-4">
                      {room.size !== 'OWNER EDITABLE' && (
                        <span className="flex items-center gap-1.5 font-sans text-[11px] text-ivory-500">
                          <Move size={11} className="text-gold-500/70" />
                          {room.size}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5 font-sans text-[11px] text-ivory-500">
                        <BedDouble size={11} className="text-gold-500/70" />
                        {room.beds}
                      </span>
                    </div>

                    <p className="font-sans text-sm text-ivory-500 leading-relaxed mb-5 line-clamp-2">
                      {room.description}
                    </p>

                    <button className="flex items-center gap-2 font-sans text-[10px] text-gold-400 tracking-widest uppercase border-b border-gold-500/30 pb-0.5 hover:text-gold-300 hover:border-gold-500 transition-colors duration-400">
                      <Eye size={10} />
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Enquiry note */}
          <div
            className={`mt-12 text-center transition-all duration-700 delay-400 ease-premium {
              visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p className="font-sans text-sm text-ivory-500 mb-5">
              For room rates, packages, and availability — contact us directly.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Check Availability
            </a>
          </div>
        </div>
      </section>

      {/* Room detail modal */}
      {selectedRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-bg/95 backdrop-blur-md"
          onClick={() => setSelectedRoom(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedRoom.name} details`}
        >
          {/* Decorative border glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
          </div>

          <div
            className="relative bg-heritage-surface max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-luxury border border-gold-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            {!modalImageError && (
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                  onError={() => setModalImageError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-heritage-surface via-transparent to-transparent" />
              </div>
            )}

            <button
              onClick={() => setSelectedRoom(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-heritage-bg/80 backdrop-blur-sm flex items-center justify-center text-ivory-400 hover:text-ivory-100 hover:bg-gold-500/20 transition-all duration-300 rounded-full z-10"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {/* Content */}
            <div className="p-8 lg:p-10">
              <h3 className="font-serif text-3xl text-ivory-100 mb-4">{selectedRoom.name}</h3>

              <div className="flex items-center gap-5 mb-5">
                {selectedRoom.size !== 'OWNER EDITABLE' && (
                  <span className="flex items-center gap-1.5 font-sans text-sm text-ivory-400">
                    <Move size={13} className="text-gold-500/70" /> {selectedRoom.size}
                  </span>
                )}
                <span className="flex items-center gap-1.5 font-sans text-sm text-ivory-400">
                  <BedDouble size={13} className="text-gold-500/70" /> {selectedRoom.beds}
                </span>
                <span className="flex items-center gap-1.5 font-sans text-sm text-ivory-400">
                  <Eye size={13} className="text-gold-500/70" /> {selectedRoom.view}
                </span>
              </div>

              <div className="divider" />

              <p className="body-text mb-6">{selectedRoom.description}</p>

              <div className="mb-8">
                <p className="section-label mb-4">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.features.map((f) => (
                    <span key={f} className="font-sans text-[11px] bg-heritage-card text-ivory-300 px-3 py-1.5 border border-heritage-border">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={getWhatsAppUrl({ room: selectedRoom.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
                onClick={() => setSelectedRoom(null)}
              >
                Book This Room
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
