import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Plus } from 'lucide-react';
import { KineticText, hasFinePointer, prefersReducedMotion } from './MotionPrimitives';
import { PageId, getPagePath } from '../pages/types';

/* ==========================================================================
   1. RollingChars — Per-Character Masked Wave Hover (Cody Brown nav links)
   ========================================================================== */
interface RollingCharsProps {
  text: string;
  className?: string;
}

export const RollingChars: React.FC<RollingCharsProps> = ({ text, className = '' }) => {
  const chars = Array.from(text);
  return (
    <span className={`inline-flex ${className}`} aria-label={text}>
      {chars.map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          aria-hidden="true"
          className="cbd-char-slot"
          style={{ '--char-delay': `${idx * 20}ms` } as React.CSSProperties}
        >
          <span className="cbd-char-top">{ch === ' ' ? '\u00A0' : ch}</span>
          <span className="cbd-char-bot">{ch === ' ' ? '\u00A0' : ch}</span>
        </span>
      ))}
    </span>
  );
};

/* ==========================================================================
   2. CodyPillButton & CodyPillLink
   Signature pill CTA: directional cursor-entry radial fill + rolling label +
   embedded circular disc with swapping diagonal arrows
   ========================================================================== */
interface CodyPillBaseProps {
  label: string;
  variant?: 'primary' | 'outline';
  cursorLabel?: string;
  className?: string;
  icon?: React.ReactNode;
}

interface CodyPillButtonProps extends CodyPillBaseProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

interface CodyPillLinkProps extends CodyPillBaseProps {
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

function capturePointerEntry(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  el.style.setProperty('--fill-x', `${x.toFixed(1)}%`);
  el.style.setProperty('--fill-y', `${y.toFixed(1)}%`);
}

export const CodyPillButton: React.FC<CodyPillButtonProps> = ({
  label,
  variant = 'primary',
  cursorLabel,
  className = '',
  icon,
  onClick,
  type = 'button',
  ariaLabel,
}) => {
  const arrow = icon ?? <ArrowUpRight className="w-4 h-4" aria-hidden="true" />;

  return (
    <button
      type={type}
      onClick={onClick}
      onPointerEnter={capturePointerEntry}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      className={`cbd-pill-btn kinetic-trigger text-xs sm:text-sm font-semibold active:scale-[0.97] ${
        variant === 'primary' ? 'is-primary shadow-sm' : 'is-outline'
      } ${className}`}
    >
      <KineticText text={label} />
      <span className="cbd-pill-disc" aria-hidden="true">
        <span className="cbd-arrow-a">{arrow}</span>
        <span className="cbd-arrow-b">{arrow}</span>
      </span>
    </button>
  );
};

export const CodyPillLink: React.FC<CodyPillLinkProps> = ({
  label,
  variant = 'primary',
  cursorLabel,
  className = '',
  icon,
  href,
  target,
  rel,
  ariaLabel,
}) => {
  const arrow = icon ?? <ArrowUpRight className="w-4 h-4" aria-hidden="true" />;

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onPointerEnter={capturePointerEntry}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      className={`cbd-pill-btn kinetic-trigger text-xs sm:text-sm font-semibold active:scale-[0.97] ${
        variant === 'primary' ? 'is-primary shadow-sm' : 'is-outline'
      } ${className}`}
    >
      <KineticText text={label} />
      <span className="cbd-pill-disc" aria-hidden="true">
        <span className="cbd-arrow-a">{arrow}</span>
        <span className="cbd-arrow-b">{arrow}</span>
      </span>
    </a>
  );
};

/* ==========================================================================
   3. SectionHeadingRule — Editorial Heading + Self-Drawing 1px Hairline
   ========================================================================== */
interface SectionHeadingRuleProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  asH1?: boolean;
  className?: string;
}

export const SectionHeadingRule: React.FC<SectionHeadingRuleProps> = ({
  eyebrow,
  heading,
  subtitle,
  rightSlot,
  asH1 = false,
  className = '',
}) => {
  const ruleRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    const el = ruleRef.current;
    if (!el || prefersReducedMotion()) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ruleRef} className={`space-y-5 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest block"
            style={{ color: 'var(--brand-accent)' }}
          >
            {eyebrow}
          </span>
          {asH1 ? (
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight outline-none"
            >
              {heading}
            </h1>
          ) : (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {heading}
            </h2>
          )}
          {subtitle && (
            <p className="text-sm sm:text-base theme-text-secondary prose-measure">{subtitle}</p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      <div className={`cbd-sec-rule ${drawn ? 'is-drawn' : ''}`} aria-hidden="true" />
    </div>
  );
};

/* ==========================================================================
   4. LiveLocalClock — Real-Time Garut / WIB Local Clock (Header & Footer)
   ========================================================================== */
export const LiveLocalClock: React.FC<{ city?: string; className?: string }> = ({
  city = 'Garut, ID',
  className = '',
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} WIB`);
      } catch {
        const d = new Date();
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        setTimeStr(`${hh}:${mm} WIB`);
      }
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] theme-text-muted ${className}`}
    >
      <Clock className="w-3 h-3 shrink-0" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
      <span>{city}</span>
      {timeStr && (
        <>
          <span className="opacity-45">·</span>
          <span className="theme-text-secondary font-semibold">{timeStr}</span>
        </>
      )}
    </span>
  );
};

/* ==========================================================================
   5. InteractiveEmblemBadge — Scroll-Rotating Circular Seal + Boing Click
   ========================================================================== */
interface InteractiveEmblemBadgeProps {
  ringText: string;
  centerLabel: string;
  onClick?: () => void;
  ariaLabel: string;
}

export const InteractiveEmblemBadge: React.FC<InteractiveEmblemBadgeProps> = ({
  ringText,
  centerLabel,
  onClick,
  ariaLabel,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [boinging, setBoinging] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (svgRef.current) {
          const deg = -6 + window.scrollY * 0.14;
          svgRef.current.style.transform = `rotate(${deg.toFixed(1)}deg)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    setBoinging(true);
    window.setTimeout(() => setBoinging(false), 560);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border floating-glass-surface backdrop-blur-md shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
        boinging ? 'cbd-emblem-boing' : ''
      }`}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        className="w-full h-full p-1 will-change-transform"
        aria-hidden="true"
      >
        <defs>
          <path
            id="cbd-emblem-circle"
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-[8.6px] font-mono font-bold uppercase tracking-[0.22em] opacity-80"
        >
          <textPath href="#cbd-emblem-circle" startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-xs sm:text-sm tracking-tight"
        style={{ color: 'var(--brand-accent)' }}
      >
        {centerLabel}
      </span>
    </button>
  );
};

/* ==========================================================================
   6. StickySplitTimeline — Sticky Intro + Live Vertical Scroll Rail +
      Hollow-to-Solid Editorial Numerals (01, 02, 03)
   ========================================================================== */
export interface TimelineStepItem {
  code: string;
  title: string;
  description: string;
  footnote: string;
}

interface StickySplitTimelineProps {
  eyebrow: string;
  heading: string;
  intro: string;
  ctaLabel: string;
  onCtaClick: () => void;
  steps: TimelineStepItem[];
}

export const StickySplitTimeline: React.FC<StickySplitTimelineProps> = ({
  eyebrow,
  heading,
  intro,
  ctaLabel,
  onCtaClick,
  steps,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.62 - rect.top) / Math.max(1, rect.height - vh * 0.2))
      );

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }

      let current = 0;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.62) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [steps.length]);

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left: Sticky Philosophy Column */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
        <span
          className="font-mono text-xs font-semibold uppercase tracking-widest block"
          style={{ color: 'var(--brand-accent)' }}
        >
          {eyebrow}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
          {heading}
        </h2>
        <p className="text-sm sm:text-base theme-text-secondary leading-relaxed prose-measure">
          {intro}
        </p>
        <div className="pt-2">
          <CodyPillButton label={ctaLabel} variant="outline" onClick={onCtaClick} />
        </div>
      </div>

      {/* Right: Scroll-Progress Vertical Rail + Numbered Steps */}
      <div className="lg:col-span-7 relative pl-6 sm:pl-10">
        {/* Background Rail */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-1 bottom-1 w-px"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        />
        {/* Live Filled Progress Rail */}
        <div
          ref={railFillRef}
          aria-hidden="true"
          className="absolute left-0 top-1 bottom-1 w-[2px] -ml-[0.5px] origin-top will-change-transform"
          style={{ backgroundColor: 'var(--brand-accent)', transform: 'scaleY(0.15)' }}
        />

        <ol className="divide-y theme-border" role="list">
          {steps.map((step, idx) => {
            const isLit = idx <= activeIndex;
            return (
              <li
                key={step.code}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className="py-8 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
              >
                <div className="sm:col-span-3">
                  <span
                    className={`cbd-step-numeral text-5xl sm:text-6xl block select-none ${
                      isLit ? 'is-active' : ''
                    }`}
                  >
                    {step.code}
                  </span>
                </div>
                <div className="sm:col-span-9 space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="text-sm sm:text-base theme-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                  <div className="pt-2">
                    <span
                      className="block w-8 h-px mb-2"
                      style={{ backgroundColor: 'var(--brand-accent)' }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-wider theme-text-muted">
                      {step.footnote}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

/* ==========================================================================
   7. ExpandableIndexRow — Cody Brown Services-Style Hairline Accordion Row
      with Clip-Path Floating Hover Preview Thumbnail
   ========================================================================== */
interface ExpandableIndexRowProps {
  indexLabel: string;
  title: string;
  summary: string;
  description: string;
  tags?: string[];
  previewImageSrc?: string;
  previewImageAlt?: string;
  defaultOpen?: boolean;
}

export const ExpandableIndexRow: React.FC<ExpandableIndexRowProps> = ({
  indexLabel,
  title,
  summary,
  description,
  tags,
  previewImageSrc,
  previewImageAlt,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState<boolean>(defaultOpen);
  const thumbRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || prefersReducedMotion() || !thumbRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    thumbRef.current.style.transform = `translate3d(${(nx * 26).toFixed(1)}px, -50%, 0)`;
  };

  return (
    <div
      className="cbd-index-row py-4 sm:py-5"
      data-open={open ? 'true' : 'false'}
      onMouseMove={handleMouseMove}
    >
      <div className="cbd-index-bg" aria-hidden="true" />

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative z-10 w-full text-left grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_1.05fr_44px] items-center gap-3 lg:gap-6 cursor-pointer"
      >
        <div className="flex items-baseline gap-3 min-w-0">
          <span
            className="font-mono text-xs font-semibold shrink-0"
            style={{ color: 'var(--brand-accent)' }}
          >
            {indexLabel}
          </span>
          <h3 className="cbd-index-title font-display font-bold text-base sm:text-lg tracking-tight">
            {title}
          </h3>
        </div>

        <p className="hidden lg:block text-xs sm:text-sm theme-text-secondary truncate opacity-75">
          {summary}
        </p>

        <span
          aria-hidden="true"
          className="cbd-index-plus w-9 h-9 sm:w-10 sm:h-10 rounded-full border theme-border theme-surface flex items-center justify-center shrink-0 justify-self-end"
        >
          <Plus className="w-4 h-4" />
        </span>
      </button>

      {/* Optional Floating 4:3 Hover Preview Thumbnail (Desktop only, when photo exists) */}
      {previewImageSrc && !open && (
        <div
          ref={thumbRef}
          aria-hidden="true"
          className="cbd-hover-thumb hidden lg:block pointer-events-none absolute left-[44%] top-1/2 -translate-y-1/2 z-30 w-44 aspect-[4/3] rounded-xl overflow-hidden border theme-border shadow-2xl will-change-transform"
        >
          <img
            src={previewImageSrc}
            alt={previewImageAlt ?? ''}
            loading="lazy"
            className="w-full h-full object-cover block"
          />
        </div>
      )}

      {/* Smooth 0fr -> 1fr Expandable Content */}
      <div className="cbd-index-panel relative z-10">
        <div className="cbd-index-panel-inner">
          <div className="pt-4 pb-1 pl-7 sm:pl-8 pr-2 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <p className="lg:col-span-8 text-sm sm:text-base theme-text-secondary leading-relaxed">
              {description}
            </p>
            {tags && tags.length > 0 && (
              <ul className="lg:col-span-4 flex flex-wrap gap-1.5 lg:justify-end" role="list">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-surface"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   8. DraggableCellMarquee — Architectural Cell-Divided Ticker with Drag Momentum
   ========================================================================== */
interface DraggableCellMarqueeProps {
  items: string[];
  paused?: boolean;
  ariaLabel: string;
}

export const DraggableCellMarquee: React.FC<DraggableCellMarqueeProps> = ({
  items,
  paused = false,
  ariaLabel,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const lastXRef = useRef<number>(0);
  const hoveredRef = useRef<boolean>(false);
  const pausedRef = useRef<boolean>(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (!draggingRef.current) {
            const targetSpeed = pausedRef.current || hoveredRef.current ? 0 : -42;
            velocityRef.current += (targetSpeed - velocityRef.current) * 0.08;
            offsetRef.current += velocityRef.current * dt;
          }

          if (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          } else if (offsetRef.current > 0) {
            offsetRef.current -= halfWidth;
          }

          track.style.transform = `translate3d(${offsetRef.current.toFixed(1)}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current += dx;
    velocityRef.current = dx * 28;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      className="cbd-cell-marquee theme-surface"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            aria-hidden={idx >= items.length ? 'true' : undefined}
            className="cbd-marquee-cell px-6 sm:px-8 py-4 sm:py-5 flex items-center gap-3 whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: idx % 2 === 0 ? 'var(--brand-accent)' : 'var(--brand-emerald)',
              }}
              aria-hidden="true"
            />
            <span className="font-mono text-xs sm:text-sm font-medium tracking-tight">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==========================================================================
   9. InsetAtmosphericFooter — Cody Brown Rounded Inset Atmospheric Footer
      with Film Grain, One-Click Copy Email, Sculptural Topographic Monogram,
      and Live Local Clock
   ========================================================================== */
interface InsetAtmosphericFooterProps {
  name: string;
  email: string;
  whatsappUrl: string;
  linkedinUrl: string;
  phone: string;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
  onNavigate: (page: PageId) => void;
  navLinks: { id: PageId; label: string }[];
  copyText: {
    heading: string;
    ctaWhatsapp: string;
    orEmail: string;
    copyBtn: string;
    copiedBtn: string;
    exploreLabel: string;
    connectLabel: string;
    cursorWa: string;
  };
}

export const InsetAtmosphericFooter: React.FC<InsetAtmosphericFooterProps> = ({
  name,
  email,
  whatsappUrl,
  linkedinUrl,
  phone,
  copiedField,
  onCopy,
  onNavigate,
  navLinks,
  copyText,
}) => {
  const isCopied = copiedField === 'Email';

  return (
    <footer className="px-3 sm:px-6 lg:px-8 pt-6 pb-8 mt-auto">
      <div className="max-w-6xl mx-auto cbd-footer-frame p-7 sm:p-10 lg:p-12 space-y-10">
        <div className="cbd-film-grain" aria-hidden="true" />

        {/* Top: Big Editorial CTA + Horizontal Action Row */}
        <div className="relative z-10 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-2xl leading-[1.06]">
            {copyText.heading}
          </h2>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <CodyPillLink
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              label={copyText.ctaWhatsapp}
              variant="primary"
              cursorLabel={copyText.cursorWa}
            />

            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="theme-text-muted">{copyText.orEmail}</span>
              <a
                href={`mailto:${email}`}
                className="font-mono font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={() => onCopy(email, 'Email')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border theme-elevated text-xs font-mono font-semibold hover:opacity-90 active:scale-95 transition-all"
              >
                {isCopied ? (
                  <>
                    <Check
                      className="w-3 h-3"
                      style={{ color: 'var(--brand-emerald)' }}
                      aria-hidden="true"
                    />
                    <span style={{ color: 'var(--brand-emerald)' }}>{copyText.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>{copyText.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Middle: Sculptural Topographic Monogram (Left) + Crisp Right-Aligned Columns */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-2">
          <div className="md:col-span-6">
            <svg
              viewBox="0 0 360 112"
              className="w-56 sm:w-72 h-auto select-none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="fml-monogram-clip">
                  <text
                    x="0"
                    y="94"
                    fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                    fontWeight="800"
                    fontSize="108"
                    letterSpacing="-4"
                  >
                    FML
                  </text>
                </clipPath>
              </defs>
              {/* Soft base fill */}
              <text
                x="0"
                y="94"
                fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                fontWeight="800"
                fontSize="108"
                letterSpacing="-4"
                fill="var(--text-primary)"
                fillOpacity="0.1"
              >
                FML
              </text>
              {/* Drifting topographic contour lines clipped inside monogram */}
              <g clipPath="url(#fml-monogram-clip)">
                <g className="cbd-topo-lines" stroke="var(--brand-accent)" strokeOpacity="0.58" fill="none" strokeWidth="1.35">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <path
                      key={i}
                      d={`M -20 ${12 + i * 11} Q 60 ${4 + i * 11}, 135 ${15 + i * 11} T 290 ${10 + i * 11} T 420 ${14 + i * 11}`}
                    />
                  ))}
                </g>
              </g>
              {/* Crisp hairline stroke outline */}
              <text
                x="0"
                y="94"
                fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                fontWeight="800"
                fontSize="108"
                letterSpacing="-4"
                fill="none"
                stroke="var(--border-accent)"
                strokeWidth="1.1"
              >
                FML
              </text>
            </svg>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-6 sm:gap-10 md:text-right">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] theme-text-muted">
                {copyText.exploreLabel}
              </p>
              <ul className="space-y-2 text-sm font-semibold" role="list">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={getPagePath(link.id)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="cbd-char-trigger inline-flex theme-text-secondary hover:theme-text-primary transition-colors"
                    >
                      <RollingChars text={link.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] theme-text-muted">
                {copyText.connectLabel}
              </p>
              <ul className="space-y-2 text-sm font-semibold" role="list">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={copyText.cursorWa}
                    className="cbd-char-trigger inline-flex theme-text-secondary hover:theme-text-primary transition-colors"
                  >
                    <RollingChars text={`WhatsApp ${phone}`} />
                  </a>
                </li>
                <li>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cbd-char-trigger inline-flex theme-text-secondary hover:theme-text-primary transition-colors"
                  >
                    <RollingChars text="LinkedIn" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="cbd-char-trigger inline-flex theme-text-secondary hover:theme-text-primary transition-colors"
                  >
                    <RollingChars text="Email" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Metadata Bar */}
        <div className="relative z-10 pt-5 border-t theme-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs theme-text-muted">
          <LiveLocalClock />
          <p className="font-mono text-[11px]">
            © {new Date().getFullYear()} {name}
          </p>
        </div>
      </div>
    </footer>
  );
};
