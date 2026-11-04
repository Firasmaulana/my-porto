import React, { useState, useRef } from 'react';
import { Camera, ImagePlus, RotateCcw, Maximize2, X } from 'lucide-react';
import { ActivityPhotoSlot } from '../data/portfolio';

interface ActivityPhotoGalleryProps {
  photos: ActivityPhotoSlot[];
  sectionLabel: string;
}

export const ActivityPhotoGallery: React.FC<ActivityPhotoGalleryProps> = ({
  photos,
  sectionLabel,
}) => {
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

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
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
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase" style={{ color: 'var(--brand-primary)' }}>
          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Dokumentasi Visual Kegiatan</span>
        </div>
        <span className="text-xs theme-text-muted no-print">
          Klik kartu untuk menguji unggah foto pratinjau
        </span>
      </div>

      <ul className={`grid ${gridColsClass} gap-4`} role="list">
        {photos.map((slot, index) => {
          const activeImageUrl = previewUrls[slot.id] || slot.imageUrl;
          const isLocalPreview = Boolean(previewUrls[slot.id]);

          return (
            <li key={slot.id} className="flex flex-col">
              <figure
                onMouseMove={handleSpotlightMove}
                className="interactive-card rounded-xl flex flex-col justify-between h-full"
              >
                {/* Media Frame with fixed 16:10 aspect ratio */}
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
                        className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Interactive Lightbox & Replace Overlay */}
                      <div className="no-print absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex flex-col justify-between p-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => fileInputRefs.current[slot.id]?.click()}
                            aria-label={`Ganti foto untuk ${slot.title}`}
                            className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm text-white text-xs font-medium hover:bg-black inline-flex items-center gap-1 border border-white/15"
                          >
                            <ImagePlus className="w-3 h-3" aria-hidden="true" />
                            <span>Ganti</span>
                          </button>
                          {isLocalPreview && (
                            <button
                              type="button"
                              onClick={() => handleResetSlot(slot.id)}
                              aria-label={`Reset pratinjau foto ${slot.title}`}
                              className="p-1.5 rounded-md bg-rose-950/85 text-rose-200 hover:bg-rose-900 border border-rose-400/30"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>

                        <div className="flex justify-start">
                          <button
                            type="button"
                            onClick={() => openLightbox(slot.title, slot.caption, activeImageUrl)}
                            aria-label={`Perbesar foto ${slot.title}`}
                            className="px-2.5 py-1 rounded-md bg-white/90 text-slate-900 text-xs font-semibold hover:bg-white inline-flex items-center gap-1.5 shadow-sm"
                          >
                            <Maximize2 className="w-3 h-3" aria-hidden="true" />
                            <span>Perbesar</span>
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Interactive & Elegant Empty Template Slot */
                    <div className="w-full h-full p-4 flex flex-col justify-between relative">
                      <div className="flex items-center justify-between text-[11px] font-mono theme-text-muted">
                        <span>Foto 0{index + 1}</span>
                        <span>16:10</span>
                      </div>

                      <div className="my-auto flex flex-col items-center text-center space-y-2">
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[slot.id]?.click()}
                          aria-label={`Pilih foto pratinjau untuk ${slot.title} (${sectionLabel})`}
                          className="no-print group/btn inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border theme-surface text-xs font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-95"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          <ImagePlus className="w-4 h-4 transition-transform group-hover/btn:rotate-12" aria-hidden="true" />
                          <span>Unggah Pratinjau Foto</span>
                        </button>
                        <span className="text-[11px] font-mono theme-text-muted px-2 truncate max-w-full">
                          {slot.suggestedPath}
                        </span>
                      </div>

                      <div className="text-[10px] theme-text-muted text-right font-mono">
                        Siap diisi gambar
                      </div>
                    </div>
                  )}

                  {/* Hidden file input */}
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

                {/* Semantic Figcaption */}
                <figcaption className="p-4 space-y-1 flex-1 flex flex-col justify-between relative z-10">
                  <div className="font-semibold text-xs sm:text-sm leading-snug">
                    {slot.title}
                  </div>
                  <p className="text-xs theme-text-secondary leading-relaxed">
                    {slot.caption}
                  </p>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {/* Native <dialog> Lightbox for Full-Size Photo Inspection */}
      <dialog
        ref={lightboxRef}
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
                  aria-label="Tutup pratinjau foto"
                  className="p-1.5 rounded-lg border theme-elevated hover:opacity-80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="rounded-xl overflow-hidden border theme-border bg-black/40 flex items-center justify-center max-h-[70vh]">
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
