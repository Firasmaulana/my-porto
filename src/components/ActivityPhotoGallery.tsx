import React, { useState, useRef } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ActivityPhotoSlot } from '../data/portfolio';
import { TiltCard } from './MotionPrimitives';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface ActivityPhotoGalleryProps {
  photos: ActivityPhotoSlot[];
  sectionLabel: string;
}

export const ActivityPhotoGallery: React.FC<ActivityPhotoGalleryProps> = ({
  photos,
  sectionLabel,
}) => {
  const { lang } = useLanguage();
  const ui = uiTextByLang[lang].gallery;

  // Render ONLY real populated photos — completely omit empty slots!
  const validPhotos = (photos || []).filter((p) => Boolean(p.imageUrl && p.imageUrl.trim()));

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  if (validPhotos.length === 0) return null;

  const openLightbox = (index: number) => {
    setLightboxIdx(index);
    requestAnimationFrame(() => {
      if (lightboxRef.current && !lightboxRef.current.open) {
        lightboxRef.current.showModal();
      }
    });
  };

  const closeLightbox = () => {
    if (lightboxRef.current && lightboxRef.current.open) {
      lightboxRef.current.close();
    }
  };

  const stepLightbox = (delta: number) => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      return (prev + delta + validPhotos.length) % validPhotos.length;
    });
  };

  const gridColsClass =
    validPhotos.length === 1
      ? 'grid-cols-1 max-w-md'
      : validPhotos.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const activeLightboxItem = lightboxIdx !== null ? validPhotos[lightboxIdx] : null;

  return (
    <div className="pt-6 border-t theme-border space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase"
          style={{ color: 'var(--brand-accent)' }}
        >
          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {ui.heading} ({validPhotos.length})
          </span>
        </div>
        <span className="text-xs theme-text-muted no-print">{ui.hint}</span>
      </div>

      <ul className={`grid ${gridColsClass} gap-4`} role="list">
        {validPhotos.map((slot, index) => (
          <li key={slot.id} className="flex flex-col">
            <TiltCard
              maxTilt={3.2}
              cursorLabel={ui.cursorEnlarge}
              className="rounded-2xl flex flex-col justify-between h-full"
            >
              <figure className="flex flex-col justify-between h-full relative z-10">
                {/* Clickable Full-Frame Media Container */}
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`${ui.enlargePhotoAria(slot.title)} — ${sectionLabel}`}
                  className="relative w-full border-b theme-border overflow-hidden group text-left block p-0 bg-transparent border-0 cursor-zoom-in focus-visible:outline-offset-[-3px]"
                  style={{
                    aspectRatio: '4 / 3',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <img
                    src={slot.imageUrl}
                    alt={slot.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover object-center block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  {/* Subtle Hover Zoom Badge */}
                  <div
                    aria-hidden="true"
                    className="no-print absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-end justify-between p-3"
                  >
                    <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white font-mono text-[10px]">
                      0{index + 1} / 0{validPhotos.length}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
                      <Maximize2 className="w-3 h-3" />
                      <span>{ui.enlargePhoto}</span>
                    </span>
                  </div>
                </button>

                <figcaption className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-xs sm:text-sm leading-snug">
                    {slot.title}
                  </div>
                  <p className="text-xs theme-text-secondary leading-relaxed">{slot.caption}</p>
                </figcaption>
              </figure>
            </TiltCard>
          </li>
        ))}
      </ul>

      {/* Native <dialog> Lightbox with Prev/Next Gallery Browsing */}
      <dialog
        ref={lightboxRef}
        data-lenis-prevent
        className="spec-dialog"
        aria-labelledby="lightbox-photo-title"
        onClose={() => setLightboxIdx(null)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) {
            closeLightbox();
          }
        }}
      >
        {activeLightboxItem && lightboxIdx !== null && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] theme-text-muted">
                  {sectionLabel} • 0{lightboxIdx + 1} / 0{validPhotos.length}
                </span>
                <h3 id="lightbox-photo-title" className="font-bold text-base sm:text-lg leading-snug">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm theme-text-secondary">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label={ui.closeLightboxAria}
                  className="p-2 rounded-full border theme-elevated hover:opacity-80 shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="relative rounded-xl overflow-hidden border theme-border bg-black/60 flex items-center justify-center max-h-[70dvh]">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                className="max-h-[70dvh] w-auto object-contain block"
              />

              {validPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label={lang === 'id' ? 'Foto sebelumnya' : 'Previous photo'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label={lang === 'id' ? 'Foto berikutnya' : 'Next photo'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
