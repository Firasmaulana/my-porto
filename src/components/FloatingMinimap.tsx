import React, { useEffect, useState } from 'react';
import { KineticText } from './MotionPrimitives';

export interface MinimapSection {
  id: string;
  label: string;
}

interface FloatingMinimapProps {
  sections: MinimapSection[];
  onNavigate: (id: string) => void;
}

export const FloatingMinimap: React.FC<FloatingMinimapProps> = ({
  sections,
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? 'profil');
  const [scrollPercent, setScrollPercent] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 0;
      setScrollPercent(Math.min(100, Math.max(0, pct)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [sections]);

  return (
    <nav
      aria-label="Navigasi Cepat Minimap"
      className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]"
    >
      <div className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full border theme-surface/90 backdrop-blur-xl shadow-2xl">
        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar" role="list">
          {sections.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(sec.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`kinetic-trigger px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'theme-text-secondary hover:opacity-100'
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: 'var(--brand-accent)' }
                      : undefined
                  }
                >
                  <KineticText text={sec.label} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Live Scroll Percentage Readout (Eduard Bodak style minimap badge) */}
        <div
          className="hidden sm:flex items-center gap-1.5 pl-2.5 pr-2 ml-1 border-l theme-border font-mono text-[11px] font-semibold theme-text-muted"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--brand-emerald)' }} />
          <span>{String(scrollPercent).padStart(2, '0')}%</span>
        </div>
      </div>
    </nav>
  );
};

