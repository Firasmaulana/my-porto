import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from './MotionPrimitives';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

/* ==========================================================================
   1. Opening Preloader Curtain (Bazil / Eduard Bodak Style Intro)
   Counts 00 -> 100%, reveals identity, then lifts in 5 staggered panels
   ========================================================================== */
interface OpeningPreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export const OpeningPreloader: React.FC<OpeningPreloaderProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const { lang } = useLanguage();
  const ui = uiTextByLang[lang];
  const [progress, setProgress] = useState<number>(0);
  const [phase, setPhase] = useState<'counting' | 'exiting' | 'done'>(() =>
    prefersReducedMotion() ? 'done' : 'counting'
  );

  useEffect(() => {
    if (phase === 'done') {
      onRevealStart();
      onComplete();
      return;
    }

    const duration = 1050; // Crisp, energetic 1.05s intro count
    const start = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let doneTimer: number | undefined;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out with gentle finish into 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        exitTimer = window.setTimeout(() => {
          setPhase('exiting');
          onRevealStart();
          doneTimer = window.setTimeout(() => {
            setPhase('done');
            onComplete();
          }, 860);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';
  const panels = [0, 1, 2, 3, 4];

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-[120] pointer-events-auto flex items-center justify-center overflow-hidden"
      style={{ pointerEvents: isExiting ? 'none' : 'auto' }}
    >
      {/* 5 Vertical Architectural Curtain Panels lifting in staggered wave (subpixel-overlap prevents hairline seams) */}
      <div className="absolute inset-0 grid grid-cols-5">
        {panels.map((idx) => (
          <div
            key={idx}
            className={`preloader-panel h-full w-[calc(100%+2px)] -ml-[1px] ${
              isExiting ? 'is-exiting' : ''
            }`}
            style={{
              backgroundColor: '#0b0b0f',
              boxShadow: '0 0 0 1px #0b0b0f',
              animationDelay: isExiting ? `${idx * 55}ms` : '0ms',
            }}
          />
        ))}
      </div>

      {/* Center Counter & Editorial Nameplate */}
      <div
        className="relative z-10 w-full max-w-2xl px-6 flex flex-col items-center text-center space-y-6 transition-all duration-300 ease-out"
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting ? 'translate3d(0, -28px, 0) scale(0.97)' : 'translate3d(0, 0, 0)',
        }}
      >
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a6a198]">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: '#ecd06f' }}
          />
          <span>{ui.preloader.badge}</span>
        </div>

        {/* Masked Name Reveal */}
        <div className="space-y-1.5">
          <div className="hero-mask">
            <span className="hero-line-reveal font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#f9f4ec]">
              Firas Maulana Lasidi, S.T., M.T.
            </span>
          </div>
          <div className="hero-mask">
            <span
              className="hero-line-reveal font-mono text-xs sm:text-sm text-[#a6a198]"
              style={{ animationDelay: '100ms' }}
            >
              {ui.preloader.subtitle}
            </span>
          </div>
        </div>

        {/* Big Bold Editorial Progress Counter */}
        <div className="w-full max-w-xs space-y-2.5 pt-2">
          <div className="flex items-baseline justify-between font-mono text-xs text-[#a6a198]">
            <span>{ui.preloader.loading}</span>
            <span
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums"
              style={{ color: '#ecd06f' }}
            >
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full origin-left rounded-full"
              style={{
                background: 'linear-gradient(90deg, #818cf8, #ecd06f)',
                transform: `scaleX(${progress / 100})`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   2. Full-Screen Staggered Pixel-Curtain Page Transition (Eduard Bodak style)
   Sweeps an 8x5 directional wave of pixel tiles + centered chapter title
   ========================================================================== */
export interface PageCurtainState {
  status: 'idle' | 'entering' | 'exiting';
  direction: 'forward' | 'backward';
  code: string;
  label: string;
  key: number;
}

interface PageTransitionCurtainProps {
  state: PageCurtainState;
}

const COLS = 8;
const ROWS = 5;
const TOTAL_CELLS = COLS * ROWS;

export const PageTransitionCurtain: React.FC<PageTransitionCurtainProps> = ({ state }) => {
  const { lang } = useLanguage();
  const ui = uiTextByLang[lang];
  if (state.status === 'idle') return null;

  const isEntering = state.status === 'entering';

  return (
    <div
      key={`${state.key}-${state.status}`}
      aria-hidden="true"
      className="no-print fixed inset-0 z-[110] pointer-events-auto flex items-center justify-center overflow-hidden"
      style={{ pointerEvents: isEntering ? 'auto' : 'none' }}
    >
      {/* 8x5 Staggered Pixel Grid Tiles */}
      <div
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: TOTAL_CELLS }, (_, idx) => {
          const col = idx % COLS;
          const row = Math.floor(idx / COLS);
          // Directional diagonal wave calculation
          const waveCol = state.direction === 'forward' ? col : COLS - 1 - col;
          const waveIndex = waveCol + row * 0.65;
          const delayMs = Math.round(waveIndex * 22);

          return (
            <div
              key={idx}
              className={isEntering ? 'curtain-cell-in' : 'curtain-cell-out'}
              style={{
                backgroundColor: '#0e0e16',
                boxShadow: '0 0 0 1px #0e0e16',
                animationDelay: `${delayMs}ms`,
              }}
            />
          );
        })}
      </div>

      {/* Centered Editorial Chapter Title Overlay */}
      <div className="relative z-10 overflow-clip px-6 text-center">
        <div
          className={`flex flex-col items-center gap-1.5 ${
            isEntering ? 'curtain-label-in' : 'curtain-label-out'
          }`}
        >
          <span
            className="font-mono text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: '#ecd06f' }}
          >
            {ui.curtain.pagePrefix} {state.code}
          </span>
          <span className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f9f4ec]">
            {state.label}
          </span>
        </div>
      </div>
    </div>
  );
};
