import React from 'react';
import { KineticText } from './MotionPrimitives';
import { PageId, ROUTES } from '../pages/types';

interface FloatingMinimapProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const FloatingMinimap: React.FC<FloatingMinimapProps> = ({
  activePage,
  onNavigate,
}) => {
  const activeRoute = ROUTES.find((r) => r.id === activePage) ?? ROUTES[0];

  return (
    <nav
      aria-label="Navigasi Cepat Halaman"
      className="vt-dock no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]"
    >
      <div className="floating-dock-surface flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full backdrop-blur-xl">
        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto" role="list">
          {ROUTES.map((route) => {
            const isActive = activePage === route.id;
            return (
              <li key={route.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(route.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`kinetic-trigger px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'text-white shadow-md'
                      : 'text-[#b5b0a8] hover:text-white'
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: '#4338ca' }
                      : undefined
                  }
                >
                  <KineticText text={route.label} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Live Page Index Indicator */}
        <div
          className="hidden sm:flex items-center gap-1.5 pl-2.5 pr-2 ml-1 border-l border-white/15 font-mono text-[11px] font-semibold text-[#9a958d]"
          aria-hidden="true"
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: '#34d399' }}
          />
          <span>
            {activeRoute.code}/0{ROUTES.length}
          </span>
        </div>
      </div>
    </nav>
  );
};
