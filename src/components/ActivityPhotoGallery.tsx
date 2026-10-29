import React, { useState, useRef } from 'react';
import { Camera, ImagePlus, RotateCcw, FolderOpen } from 'lucide-react';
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
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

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

  // Determine responsive grid columns based on number of slots
  const gridColsClass =
    photos.length === 1
      ? 'grid-cols-1 max-w-xl'
      : photos.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="pt-5 border-t theme-border space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Camera
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--brand-primary)' }}
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Dokumentasi Kegiatan // {sectionLabel}
          </span>
        </div>
        <span className="font-mono text-[11px] theme-text-secondary no-print">
          Klik kartu untuk pratinjau foto lokal atau simpan file di folder{' '}
          <code className="px-1.5 py-0.5 rounded theme-elevated border">public/images/dokumentasi/</code>
        </span>
      </div>

      <ul className={`grid ${gridColsClass} gap-4`} role="list">
        {photos.map((slot) => {
          const activeImageUrl = previewUrls[slot.id] || slot.imageUrl;
          const isLocalPreview = Boolean(previewUrls[slot.id]);

          return (
            <li key={slot.id} className="flex flex-col">
              <figure className="rounded-xl border theme-elevated overflow-hidden flex flex-col justify-between h-full transition-all hover:shadow-md">
                {/* Media Frame with strict 16:10 aspect ratio to prevent layout shift (CLS) */}
                <div
                  className="relative w-full border-b theme-border overflow-hidden group"
                  style={{
                    aspectRatio: slot.aspectRatio === '4/3' ? '4 / 3' : '16 / 10',
                    backgroundColor: 'var(--bg-canvas)',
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
                        className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      {/* Top-left slot badge overlay */}
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/75 backdrop-blur-sm text-white font-mono text-[10px] tracking-wider border border-white/15">
                        {slot.slotCode}
                      </div>

                      {/* Action overlay on hover for changing or resetting local preview */}
                      <div className="no-print absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[slot.id]?.click()}
                          aria-label={`Ganti foto untuk ${slot.title}`}
                          className="px-2.5 py-1 rounded bg-slate-950/80 text-white font-mono text-[11px] hover:bg-slate-900 border border-white/20 inline-flex items-center gap-1"
                        >
                          <ImagePlus className="w-3 h-3" aria-hidden="true" />
                          <span>Ganti</span>
                        </button>
                        {isLocalPreview && (
                          <button
                            type="button"
                            onClick={() => handleResetSlot(slot.id)}
                            aria-label={`Reset pratinjau foto ${slot.title}`}
                            className="p-1 rounded bg-rose-950/85 text-rose-200 hover:bg-rose-900 border border-rose-400/30"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    /* Clean Engineering Blueprint Empty Template */
                    <div className="w-full h-full p-4 flex flex-col justify-between pcb-grid-bg relative">
                      {/* Decorative Corner Crosshairs */}
                      <div className="flex items-center justify-between text-[10px] font-mono theme-text-secondary">
                        <span className="px-2 py-0.5 rounded border theme-surface font-semibold">
                          {slot.slotCode}
                        </span>
                        <span className="px-2 py-0.5 rounded border theme-surface">
                          16:10 // FRAME_READY
                        </span>
                      </div>

                      {/* Center Interactive Upload / Placeholder Prompt */}
                      <div className="my-auto flex flex-col items-center text-center px-2 py-3 space-y-2">
                        <div
                          className="w-10 h-10 rounded-full border border-dashed flex items-center justify-center theme-surface"
                          style={{ borderColor: 'var(--brand-primary)' }}
                        >
                          <ImagePlus
                            className="w-5 h-5"
                            style={{ color: 'var(--brand-primary)' }}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-semibold">Template Foto Kegiatan</p>
                          <p className="text-[11px] theme-text-secondary font-mono break-all">
                            {slot.suggestedPath}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[slot.id]?.click()}
                          aria-label={`Pilih foto pratinjau untuk ${slot.title}`}
                          className="no-print mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border theme-surface text-xs font-mono font-semibold hover:opacity-90 transition-opacity shadow-sm"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pilih Foto Pratinjau</span>
                        </button>
                      </div>

                      {/* Bottom status bar */}
                      <div className="flex items-center justify-between text-[10px] font-mono theme-text-secondary opacity-75">
                        <span>STATUS: SLOT_EMPTY</span>
                        <span>JPG / PNG / WEBP</span>
                      </div>
                    </div>
                  )}

                  {/* Hidden file input for instant local preview */}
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
                <figcaption className="p-3.5 space-y-1 flex-1 flex flex-col justify-between theme-surface">
                  <div className="font-bold text-xs sm:text-sm leading-snug">{slot.title}</div>
                  <p className="text-xs theme-text-secondary leading-relaxed">{slot.caption}</p>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

