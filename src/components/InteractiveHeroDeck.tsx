import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck, Layers } from 'lucide-react';
import { ProjectDetail } from '../data/portfolio';
import { hasFinePointer, prefersReducedMotion, KineticText } from './MotionPrimitives';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface InteractiveHeroDeckProps {
  projects: ProjectDetail[];
  onInspect: (project: ProjectDetail) => void;
}

const SWIPE_THRESHOLD_PX = 40;

export const InteractiveHeroDeck: React.FC<InteractiveHeroDeckProps> = ({
  projects,
  onInspect,
}) => {
  const { lang } = useLanguage();
  const ui = uiTextByLang[lang].deck;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [pixelWaveKey, setPixelWaveKey] = useState<number>(0);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasNudged, setHasNudged] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Trigger a gentle one-time horizontal swipe nudge on mobile when the deck scrolls into view
  useEffect(() => {
    if (hasFinePointer() || prefersReducedMotion() || hasNudged) return;
    const node = containerRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasNudged(true);
          obs.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [hasNudged]);
  const activeIndexRef = useRef<number>(activeIndex);
  activeIndexRef.current = activeIndex;

  const projectsRef = useRef<ProjectDetail[]>(projects);
  projectsRef.current = projects;

  const onInspectRef = useRef(onInspect);
  onInspectRef.current = onInspect;

  const dragMetaRef = useRef<{
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    startTime: number;
    pointerId: number;
  } | null>(null);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  const triggerCycle = (nextIdx: number) => {
    const normalized = ((nextIdx % total) + total) % total;
    setActiveIndex(normalized);
    if (!prefersReducedMotion()) {
      setPixelWaveKey((k) => k + 1);
    }
  };

  // Global window pointermove / pointerup listeners while dragging so releasing anywhere works reliably
  useEffect(() => {
    if (!isDragging) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      const meta = dragMetaRef.current;
      if (!meta || e.pointerId !== meta.pointerId) return;
      const dx = e.clientX - meta.startX;
      const dy = e.clientY - meta.startY;
      meta.lastX = dx;
      meta.lastY = dy;
      setDragOffset({ x: dx, y: dy });
    };

    const handleWindowPointerEnd = (e: PointerEvent) => {
      const meta = dragMetaRef.current;
      if (!meta || e.pointerId !== meta.pointerId) return;

      const dx = e.clientX - meta.startX;
      const dy = e.clientY - meta.startY;
      const finalX = Number.isFinite(dx) ? dx : meta.lastX;
      const finalY = Number.isFinite(dy) ? dy : meta.lastY;
      const distance = Math.hypot(finalX, finalY);
      const elapsed = Math.max(1, performance.now() - meta.startTime);
      const velocityX = Math.abs(finalX) / elapsed;

      dragMetaRef.current = null;
      setIsDragging(false);
      setDragOffset({ x: 0, y: 0 });

      const currentIdx = activeIndexRef.current;
      const count = projectsRef.current.length;

      // 1. Intentional click/tap (< 8px travel) -> open technical specs modal
      if (distance < 8) {
        onInspectRef.current(projectsRef.current[currentIdx]);
        return;
      }

      // 2. Horizontal swipe/drag past threshold OR fast horizontal flick -> switch card
      if (Math.abs(finalX) >= SWIPE_THRESHOLD_PX || (Math.abs(finalX) >= 22 && velocityX > 0.3)) {
        const step = finalX < 0 ? 1 : -1;
        const normalized = ((currentIdx + step) % count + count) % count;
        setActiveIndex(normalized);
        if (!prefersReducedMotion()) {
          setPixelWaveKey((k) => k + 1);
        }
        return;
      }

      // 3. Strong vertical/diagonal toss -> advance to next card
      if (distance >= 55) {
        const normalized = ((currentIdx + 1) % count + count) % count;
        setActiveIndex(normalized);
        if (!prefersReducedMotion()) {
          setPixelWaveKey((k) => k + 1);
        }
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerEnd);
    window.addEventListener('pointercancel', handleWindowPointerEnd);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerEnd);
      window.removeEventListener('pointercancel', handleWindowPointerEnd);
    };
  }, [isDragging]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || !hasFinePointer() || prefersReducedMotion() || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
    });
  };

  const handleMouseLeave = () => {
    if (!isDragging) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const handleFrontPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore pointer down originating on buttons/links inside the card
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (e.button !== 0) return;

    dragMetaRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      lastX: 0,
      lastY: 0,
      startTime: performance.now(),
      pointerId: e.pointerId,
    };
    setTilt({ rx: 0, ry: 0 });
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(true);
  };

  const dragProgress = Math.min(1, Math.abs(dragOffset.x) / SWIPE_THRESHOLD_PX);
  const willCycleOnRelease =
    isDragging &&
    (Math.abs(dragOffset.x) >= SWIPE_THRESHOLD_PX ||
      Math.hypot(dragOffset.x, dragOffset.y) >= 55);

  const pixelCells = Array.from({ length: 24 }, (_, idx) => idx);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onDragStart={(e) => e.preventDefault()}
      className="relative select-none"
      aria-label={ui.ariaLabel}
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
            aria-label={ui.prevAria}
            data-cursor="Prev"
            className="w-8 h-8 rounded-full border theme-surface flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => triggerCycle(activeIndex + 1)}
            aria-label={ui.nextAria}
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
          const isNextUnder = offset === 1;

          // Physical card stack fanning offsets — next card gently rises up while front card is dragged!
          const liftFactor = isNextUnder && isDragging ? dragProgress : 0;
          const translateY = offset * 12 - liftFactor * 8;
          const translateX = offset * 6 - liftFactor * 4;
          const scale = 1 - offset * 0.045 + liftFactor * 0.035;
          const rotateZ =
            offset === 0
              ? 0
              : offset === 1
              ? 1.8 * (1 - liftFactor)
              : offset === 2
              ? 3.4
              : 4.5;
          const opacity = offset > 2 ? 0 : 1 - offset * 0.18 + liftFactor * 0.14;
          const zIndex = total - offset;

          const dragRotate = Math.max(-14, Math.min(14, dragOffset.x * 0.06));
          const frontTransform = isFront
            ? isDragging
              ? `perspective(1000px) translate3d(${dragOffset.x.toFixed(1)}px, ${(dragOffset.y * 0.25).toFixed(1)}px, 0) rotateZ(${dragRotate.toFixed(2)}deg) scale(1.01)`
              : `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(0, 0, 0) scale(1)`
            : `perspective(1000px) translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

          return (
            <div
              key={project.id}
              onPointerDown={isFront ? handleFrontPointerDown : undefined}
              onClick={() => {
                if (!isFront) {
                  triggerCycle(idx);
                }
              }}
              data-cursor={
                isFront
                  ? isDragging
                    ? willCycleOnRelease
                      ? dragOffset.x < 0
                        ? ui.cursorReleaseNext
                        : ui.cursorReleasePrev
                      : ui.cursorDragMove
                    : ui.cursorDragInspect
                  : ui.cursorSelectCard
              }
              className={`absolute inset-x-0 top-0 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between overflow-clip ${
                isFront
                  ? `theme-surface shadow-xl ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} ${
                      hasNudged && !isDragging && activeIndex === 0 ? 'deck-swipe-nudge' : ''
                    }`
                  : 'theme-elevated cursor-pointer hover:brightness-95'
              }`}
              style={{
                minHeight: '345px',
                transform: frontTransform,
                opacity,
                zIndex,
                touchAction: isFront ? 'pan-y' : 'auto',
                transition:
                  isFront && isDragging
                    ? 'none'
                    : 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, border-color 0.25s ease',
                pointerEvents: offset > 2 ? 'none' : 'auto',
                borderColor:
                  isFront && willCycleOnRelease
                    ? 'var(--brand-accent)'
                    : isFront
                    ? 'color-mix(in oklab, var(--brand-accent) 42%, var(--border-subtle))'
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
                        animationDelay: `${((cellIdx % 6) + Math.floor(cellIdx / 6)) * 24}ms`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Live Swipe Indicator Pill when dragged past threshold */}
              {isFront && willCycleOnRelease && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-white shadow-md"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  {dragOffset.x < 0 ? ui.pillReleaseNext : ui.pillReleasePrev}
                </div>
              )}

              <div className="space-y-4 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="finguard-badge-black font-mono text-[10px] px-2.5 py-1 rounded-full">
                    {project.codeName}
                  </span>
                  <span className="finguard-badge-orange inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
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
                    data-cursor={ui.cursorSpecs}
                    className="finguard-split-cta kinetic-trigger shrink-0 transition-transform active:scale-95"
                  >
                    <span className="finguard-split-cta-pill px-3.5 py-2 text-[11px] shadow-sm">
                      <KineticText text={ui.ctaSpecs} />
                    </span>
                    <span className="finguard-split-cta-circle w-8 h-8 shadow-sm">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Interactive Dots Indicator + Subtle Gesture Hint */}
      <div className="flex items-center justify-between gap-2 mt-4 px-1">
        <span className="text-[11px] font-mono theme-text-muted">{ui.gestureHint}</span>
        <div className="flex items-center gap-2">
          {projects.map((p, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => triggerCycle(idx)}
                aria-label={ui.dotAria(p.title)}
                aria-pressed={isActive}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: isActive ? '26px' : '8px',
                  backgroundColor: isActive ? 'var(--brand-accent)' : 'var(--border-accent)',
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
