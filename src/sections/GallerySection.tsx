import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from '../components/ui/SafeImage';
import { Section } from '../components/ui/Section';

export function GallerySection() {
  const items = siteConfig.gallery;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <Section
      id="gallery"
      kicker="Inside The Club"
      title="A SPACE YOU WANT TO RETURN TO"
      subtitle="Explore our midnight & rose-gold strength bays, dumbbell racks, and cardio floor. Click any photo to inspect full screen."
    >
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#1F2A44] bg-[#111827] text-left cursor-pointer"
          >
            <SafeImage
              src={item.image}
              alt={item.alt}
              width={800}
              height={item.aspect === 'tall' ? 1000 : 600}
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-square'
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D4A373]">
                  {item.category}
                </p>
                <p className="text-sm font-semibold text-[#F7F3EE]">
                  {item.title}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0F1E]/80 border border-[#1F2A44] text-[#F0D3B5] opacity-90 group-hover:border-[#D4A373]">
                <Expand className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-[#050811]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX;
            const delta = touchStartX - endX;
            if (delta > 40) {
              setLightboxIndex((lightboxIndex + 1) % items.length);
            }
            if (delta < -40) {
              setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
            }
            setTouchStartX(null);
          }}
        >
          <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
            <div>
              <p className="text-xs text-[#D4A373]">
                {activeItem.category} · {lightboxIndex + 1} / {items.length}
              </p>
              <p className="text-base font-semibold text-[#F7F3EE]">
                {activeItem.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] bg-[#111827] text-[#F7F3EE] hover:border-[#D4A373] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4 overflow-hidden">
            <SafeImage
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-xl border border-[#1F2A44] object-contain"
            />
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + items.length) % items.length
                )
              }
              aria-label="Previous image"
              className="inline-flex h-11 px-4 items-center gap-2 rounded-lg border border-[#1F2A44] bg-[#111827] text-sm text-[#F7F3EE] hover:border-[#D4A373] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % items.length)
              }
              aria-label="Next image"
              className="inline-flex h-11 px-4 items-center gap-2 rounded-lg border border-[#1F2A44] bg-[#111827] text-sm text-[#F7F3EE] hover:border-[#D4A373] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
