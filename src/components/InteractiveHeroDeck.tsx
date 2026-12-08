import React, { useState, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck, Layers } from 'lucide-react';
import { ProjectDetail } from '../data/portfolio';
import { hasFinePointer, prefersReducedMotion, KineticText } from './MotionPrimitives';

interface InteractiveHeroDeckProps {
  projects: ProjectDetail[];
  onInspect: (project: ProjectDetail) => void;
}

export const InteractiveHeroDeck: React.FC<InteractiveHeroDeckProps> = ({
  projects,
  onInspect,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [pixelWaveKey, setPixelWaveKey] = useState<number>(0);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const total = projects.length;

  const triggerCycle = (nextIdx: number) => {
    const normalized = ((nextIdx % total) + total) % total;
    setActiveIndex(normalized);
    if (!prefersReducedMotion()) {
      setPixelWaveKey((k) => k + 1);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || prefersReducedMotion() || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const activeProject = projects[activeIndex];

  // Pixel transition grid cells (6x4 = 24 micro-blocks for crisp Eduard Bodak pixel flash)
  const pixelCells = Array.from({ length: 24 }, (_, idx) => idx);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative select-none"
      aria-label="Kartu interaktif proyek unggulan"
    >
      {/* Top Bar: Counter & Controls */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="inline-flex items-center gap-2 text-xs font-mono theme-text-muted">
          <Layers className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
          <span>
            SHOWCASE 0{activeIndex + 1} / 0{total}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => triggerCycle(activeIndex - 1)}
            aria-label="Proyek sebelumnya"
            data-cursor="Prev"
            className="w-8 h-8 rounded-full border theme-surface flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => triggerCycle(activeIndex + 1)}
            aria-label="Proyek berikutnya"
            data-cursor="Next"
            className="w-8 h-8 rounded-full border theme-surface flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stacked 3D Physical Deck */}
      <div className="relative min-h-[370px] sm:min-h-[390px]">
        {projects.map((project, idx) => {
          const offset = ((idx - activeIndex) + total) % total;
          const isFront = offset === 0;

          // Physical card stack fanning offsets
          const translateY = offset * 12;
          const translateX = offset * 6;
          const scale = 1 - offset * 0.045;
          const rotateZ = offset === 0 ? 0 : offset === 1 ? 1.8 : offset === 2 ? 3.4 : 4.5;
          const opacity = offset > 2 ? 0 : 1 - offset * 0.18;
          const zIndex = total - offset;

          const frontTransform = isFront
            ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(0, 0, 0) scale(1)`
            : `perspective(1000px) translate3d(${translateX}px, ${translateY}px, 0) rotateZ(${rotateZ}deg) scale(${scale})`;

          return (
            <div
              key={project.id}
              onClick={() => {
                if (!isFront) {
                  triggerCycle(idx);
                }
              }}
              data-cursor={isFront ? 'Tarik / Bedah' : 'Pilih Kartu'}
              className={`absolute inset-x-0 top-0 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-clip ${
                isFront
                  ? 'theme-surface shadow-xl cursor-default'
                  : 'theme-elevated cursor-pointer hover:brightness-95'
              }`}
              style={{
                minHeight: '345px',
                transform: frontTransform,
                opacity,
                zIndex,
                pointerEvents: offset > 2 ? 'none' : 'auto',
                borderColor: isFront
                  ? 'color-mix(in oklab, var(--brand-accent) 35%, var(--border-subtle))'
                  : undefined,
              }}
              aria-hidden={!isFront}
            >
              {/* Pixel Transition Micro-Sweep Overlay when cycling */}
              {isFront && pixelWaveKey > 0 && (
                <div
                  key={pixelWaveKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 grid grid-cols-6 grid-rows-4"
                >
                  {pixelCells.map((cellIdx) => (
                    <span
                      key={cellIdx}
                      className="pixel-flash-cell"
                      style={{
                        animationDelay: `${((cellIdx % 6) + Math.floor(cellIdx / 6)) * 28}ms`,
                      }}
                    />
                  ))}
                </div>
              )}

              <div className="space-y-4 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-elevated">
                    {project.codeName}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--brand-emerald)' }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{project.badge}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm theme-text-secondary leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-2 pt-1">
                  {project.hardwareSpecs.slice(0, 2).map((spec) => (
                    <div key={spec.label} className="p-2.5 rounded-xl border theme-elevated">
                      <dt className="text-[10px] font-mono uppercase theme-text-muted">
                        {spec.label}
                      </dt>
                      <dd className="text-xs font-semibold mt-0.5 truncate" title={spec.value}>
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-4 mt-4 border-t theme-border flex items-center justify-between gap-3 relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded theme-elevated"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {isFront && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspect(activeProject);
                    }}
                    data-cursor="Bedah →"
                    className="kinetic-trigger shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white shadow-sm transition-transform active:scale-95"
                    style={{ backgroundColor: 'var(--brand-accent)' }}
                  >
                    <KineticText text="Detail Teknis" />
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Interactive Dots Indicator */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {projects.map((p, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => triggerCycle(idx)}
              aria-label={`Tampilkan kartu ${p.title}`}
              aria-pressed={isActive}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: isActive ? '28px' : '8px',
                backgroundColor: isActive ? 'var(--brand-accent)' : 'var(--border-accent)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
