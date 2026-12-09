import React, { useState, useRef } from 'react';
import { Camera, ImagePlus, RotateCcw, Maximize2, X } from 'lucide-react';
import { ActivityPhotoSlot } from '../data/portfolio';
import { TiltCard, KineticText } from './MotionPrimitives';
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
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    caption: string;
    url: string;
  } | null>(null);

  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const lightboxRef = useRef<HTMLDialogElement>(null);

  if (!photos || photos.length === 0) return null;

  const handleFileChange = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrls((prev) => {
      if (prev[slotId]) {
        URL.revokeObjectURL(prev[slotId]);
      }
      return {
        ...prev,
        [slotId]: objectUrl,
      };
    });
  };

  const handleResetSlot = (slotId: string) => {
    setPreviewUrls((prev) => {
      const next = { ...prev };
      if (next[slotId]) {
        URL.revokeObjectURL(next[slotId]);
        delete next[slotId];
      }
      return next;
    });
    const input = fileInputRefs.current[slotId];
    if (input) {
      input.value = '';
    }
  };

  const openLightbox = (title: string, caption: string, url: string) => {
    setLightboxItem({ title, caption, url });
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

  const gridColsClass =
    photos.length === 1
      ? 'grid-cols-1 max-w-lg'
      : photos.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="pt-6 border-t theme-border space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase"
          style={{ color: 'var(--brand-accent)' }}
        >
          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{ui.heading}</span>
        </div>
        <span className="text-xs theme-text-muted no-print">{ui.hint}</span>
      </div>

      <ul className={`grid ${gridColsClass} gap-4`} role="list">
        {photos.map((slot, index) => {
          const activeImageUrl = previewUrls[slot.id] || slot.imageUrl;
          const isLocalPreview = Boolean(previewUrls[slot.id]);

          return (
            <li key={slot.id} className="flex flex-col">
              <TiltCard
                maxTilt={3.2}
                cursorLabel={activeImageUrl ? ui.cursorEnlarge : ui.cursorUpload}
                className="rounded-xl flex flex-col justify-between h-full"
              >
                <figure className="flex flex-col justify-between h-full relative z-10">
                  {/* Fixed 16:10 Media Frame to avoid layout shift */}
                  <div
                    className="relative w-full border-b theme-border overflow-hidden group"
                    style={{
                      aspectRatio: slot.aspectRatio === '4/3' ? '4 / 3' : '16 / 10',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    {activeImageUrl ? (
                      <>
                        <img
                          src={activeImageUrl}
                          alt={slot.title}
                          width={800}
                          height={500}
                          loading="lazy"
                          className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />

                        {/* Hover Actions Overlay */}
                        <div className="no-print absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex flex-col justify-between p-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => fileInputRefs.current[slot.id]?.click()}
                              aria-label={ui.replacePhotoAria(slot.title)}
                              className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm text-white text-xs font-medium hover:bg-black inline-flex items-center gap-1 border border-white/15"
                            >
                              <ImagePlus className="w-3 h-3" aria-hidden="true" />
                              <span>{ui.replacePhoto}</span>
                            </button>
                            {isLocalPreview && (
                              <button
                                type="button"
                                onClick={() => handleResetSlot(slot.id)}
                                aria-label={ui.resetPhotoAria(slot.title)}
                                className="p-1.5 rounded-full bg-rose-950/85 text-rose-200 hover:bg-rose-900 border border-rose-400/30"
                              >
                                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>

                          <div className="flex justify-start">
                            <button
                              type="button"
                              onClick={() => openLightbox(slot.title, slot.caption, activeImageUrl)}
                              aria-label={ui.enlargePhotoAria(slot.title)}
                              className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-semibold hover:bg-white/90 inline-flex items-center gap-1.5 shadow-sm"
                            >
                              <Maximize2 className="w-3 h-3" aria-hidden="true" />
                              <span>{ui.enlargePhoto}</span>
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Refined Warm Editorial Empty Photo Slot */
                      <div className="w-full h-full p-4 flex flex-col justify-between relative">
                        <div className="flex items-center justify-between text-[11px] font-mono theme-text-muted">
                          <span>0{index + 1}</span>
                          <span>16:10</span>
                        </div>

                        <div className="my-auto flex flex-col items-center text-center space-y-2">
                          <button
                            type="button"
                            onClick={() => fileInputRefs.current[slot.id]?.click()}
                            aria-label={ui.addPhotoAria(slot.title, sectionLabel)}
                            className="kinetic-trigger no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-full border theme-surface text-xs font-semibold shadow-sm transition-transform hover:scale-[1.03] active:scale-95"
                            style={{ color: 'var(--brand-accent)' }}
                          >
                            <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                            <KineticText text={ui.addPhoto} />
                          </button>
                          <span className="text-[11px] font-mono theme-text-muted px-2 truncate max-w-full">
                            {slot.suggestedPath}
                          </span>
                        </div>

                        <div className="text-[10px] font-mono theme-text-muted text-right">
                          {ui.readySlot}
                        </div>
                      </div>
                    )}

                    <input
                      ref={(el) => {
                        fileInputRefs.current[slot.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(slot.id, e)}
                      className="visually-hidden"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </div>

                  <figcaption className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                    <div className="font-semibold text-xs sm:text-sm leading-snug">
                      {slot.title}
                    </div>
                    <p className="text-xs theme-text-secondary leading-relaxed">
                      {slot.caption}
                    </p>
                  </figcaption>
                </figure>
              </TiltCard>
            </li>
          );
        })}
      </ul>

      {/* Native <dialog> Lightbox for Full-Size Photo Inspection */}
      <dialog
        ref={lightboxRef}
        data-lenis-prevent
        className="spec-dialog"
        aria-labelledby="lightbox-photo-title"
        onClose={() => setLightboxItem(null)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) {
            closeLightbox();
          }
        }}
      >
        {lightboxItem && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="lightbox-photo-title" className="font-bold text-base sm:text-lg">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm theme-text-secondary mt-0.5">
                  {lightboxItem.caption}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label={ui.closeLightboxAria}
                  className="p-2 rounded-full border theme-elevated hover:opacity-80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="rounded-xl overflow-hidden border theme-border bg-black/50 flex items-center justify-center max-h-[70vh]">
              <img
                src={lightboxItem.url}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto object-contain block"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
