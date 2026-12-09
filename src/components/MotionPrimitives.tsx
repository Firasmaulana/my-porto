import React, { useEffect, useRef, useState } from 'react';

/* ==========================================================================
   Helper: Check reduced motion & fine pointer
   ========================================================================== */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}

/* ==========================================================================
   1. Custom Magnetic Cursor Follower (Desktop fine pointer only)
   Morphs contextually when hovering elements with [data-cursor="..."]
   ========================================================================== */
export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isPressed, setIsPressed] = useState<boolean>(false);
  const [isActiveLink, setIsActiveLink] = useState<boolean>(false);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsActiveLink(true);
      } else {
        setLabel('');
        const interactive = target?.closest('a, button, input, [role="tab"]');
        setIsActiveLink(Boolean(interactive));
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    const tick = () => {
      // Smooth spring lerp for tactile physical weight
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor-follower no-print pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center will-change-transform"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.2s ease',
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ease-out -translate-x-1/2 -translate-y-1/2 ${
          label
            ? 'px-3.5 py-1.5 text-[11px] font-mono font-semibold tracking-wide shadow-lg'
            : isActiveLink
            ? 'w-7 h-7 border-[1.5px]'
            : 'w-3.5 h-3.5 border-[1.5px]'
        }`}
        style={{
          backgroundColor: label
            ? 'var(--brand-accent)'
            : isActiveLink
            ? 'color-mix(in oklab, var(--brand-accent) 12%, transparent)'
            : 'transparent',
          borderColor: label
            ? 'var(--brand-accent)'
            : 'color-mix(in oklab, var(--text-primary) 45%, transparent)',
          color: '#ffffff',
          transform: `translate(-50%, -50%) scale(${isPressed ? 0.88 : 1})`,
        }}
      >
        {label ? <span>{label}</span> : null}
      </div>
    </div>
  );
};

/* ==========================================================================
   2. Magnetic Wrapper (Tactile attraction toward pointer)
   ========================================================================== */
interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.25,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   3. Kinetic Rolling Text (Vertical dual-layer roll on hover)
   ========================================================================== */
interface KineticTextProps {
  text: string;
  className?: string;
}

export const KineticText: React.FC<KineticTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`kinetic-text-wrap relative inline-flex overflow-clip leading-tight ${className}`}>
      <span className="kinetic-text-primary block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="kinetic-text-clone absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        {text}
      </span>
    </span>
  );
};

/* ==========================================================================
   4. Tactile 3D Tilt Card (Mouse-reactive perspective rotation + sheen)
   ========================================================================== */
interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  cursorLabel?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  maxTilt = 4.5,
  cursorLabel,
  className = '',
  style,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={cardRef}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tactile-card ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   5. Scroll-Triggered Staggered Reveal (IntersectionObserver)
   ========================================================================== */
interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (shown) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.unobserve(node);
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      className={`reveal-block ${shown ? 'is-revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   6. Interactive Pixel Grid Trail Canvas (Inspired by Eduard Bodak's Pixel Motif)
   Lightweight 2D canvas that illuminates soft architectural pixels on mouse move
   ========================================================================== */
export const PixelTrailCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = 36;
    const activeCells = new Map<string, { col: number; row: number; alpha: number }>();
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);

      // Illuminate hovered cell + subtle neighboring pixel accent
      const neighbors = [
        [col, row, 0.22],
        [col + 1, row, 0.09],
        [col, row + 1, 0.09],
      ] as const;

      for (const [c, r, a] of neighbors) {
        const key = `${c},${r}`;
        const existing = activeCells.get(key);
        if (!existing || existing.alpha < a) {
          activeCells.set(key, { col: c, row: r, alpha: a });
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const render = () => {
      if (isVisible && activeCells.size > 0) {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        ctx.clearRect(0, 0, width, height);

        const isDark =
          document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content === 'dark' ||
          (document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content === 'light dark' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);

        const rgb = isDark ? '129, 140, 248' : '58, 49, 141';

        for (const [key, cell] of activeCells.entries()) {
          ctx.fillStyle = `rgba(${rgb}, ${cell.alpha.toFixed(3)})`;
          ctx.fillRect(
            cell.col * cellSize + 2,
            cell.row * cellSize + 2,
            cellSize - 4,
            cellSize - 4
          );
          cell.alpha -= 0.008;
          if (cell.alpha <= 0.005) {
            activeCells.delete(key);
          }
        }
      } else if (activeCells.size === 0) {
        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90 no-print"
    />
  );
};
