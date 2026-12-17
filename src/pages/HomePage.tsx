import React from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { getPortfolioData, ProjectDetail } from '../data/portfolio';
import {
  KineticText,
  TiltCard,
  Reveal,
} from '../components/MotionPrimitives';
import { InteractivePortraitHero } from '../components/InteractivePortraitHero';
import { InteractiveHeroDeck } from '../components/InteractiveHeroDeck';
import { PageId } from './types';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onInspectProject: (project: ProjectDetail) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
  introReady: boolean;
}

const portalIcons: Record<
  Exclude<PageId, 'beranda'>,
  React.FC<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  pengalaman: Briefcase,
  proyek: Cpu,
  akademik: GraduationCap,
  keahlian: Layers,
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectProject,
  copiedField,
  onCopy,
  introReady,
}) => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];

  return (
    <div className="page-view-shell">
      {/* 1. Interactive Portrait & Cursor/Scroll Parallax Hero */}
      <InteractivePortraitHero
        onNavigate={onNavigate}
        copiedField={copiedField}
        onCopy={onCopy}
        introReady={introReady}
      />

      {/* 2. Key Credentials (Finguard 3-Block KPI) + Profile Summary & Draggable Showcase Deck */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 space-y-14">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="list">
          {data.stats.map((stat, idx) => {
            const StatIcon = idx === 0 ? Briefcase : idx === 1 ? Award : GraduationCap;
            const cardVariantClass =
              idx === 0
                ? 'finguard-stat-orange'
                : idx === 1
                ? 'finguard-stat-black'
                : 'finguard-stat-concrete';
            const iconBadgeClass =
              idx === 0
                ? 'bg-[#020202] text-white'
                : idx === 1
                ? 'bg-[#ff4b0c] text-white'
                : 'bg-[#ff4b0c] text-white';
            const valueStyle =
              idx === 0
                ? { color: '#ffffff' }
                : idx === 1
                ? { color: '#ffffff' }
                : { color: 'var(--text-primary)' };
            const sublabelClass =
              idx === 0
                ? 'text-xs sm:text-sm text-white/85 mt-0.5'
                : idx === 1
                ? 'text-xs sm:text-sm text-white/75 mt-0.5'
                : 'text-xs sm:text-sm theme-text-secondary mt-0.5';

            return (
              <li key={stat.label}>
                <Reveal delayMs={idx * 60}>
                  <TiltCard
                    maxTilt={3.2}
                    className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4 h-full ${cardVariantClass}`}
                  >
                    <div className="flex items-start justify-between gap-3 relative z-10">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${iconBadgeClass}`}
                        aria-hidden="true"
                      >
                        <StatIcon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest opacity-60">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-1.5 relative z-10">
                      <span
                        className="block text-4xl sm:text-5xl font-display font-extrabold uppercase tracking-tight leading-none"
                        style={valueStyle}
                      >
                        {stat.value}
                      </span>
                      <div className="font-bold text-sm sm:text-base pt-1">{stat.label}</div>
                      <div className={sublabelClass}>{stat.sublabel}</div>
                    </div>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
          <div className="lg:col-span-6 space-y-4">
            <Reveal>
              <span
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] block"
                style={{ color: 'var(--brand-accent)' }}
              >
                {ui.home.profileEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
                {ui.home.profileHeading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed theme-text-secondary mt-4 prose-measure">
                {data.summary}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <InteractiveHeroDeck
                projects={data.featuredProjects}
                onInspect={onInspectProject}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Explore Portfolio Chapters (Full-Bleed Finguard Jet Black Band with Orange-Flip Tiles) */}
      <section className="finguard-dark-band border-t border-white/10 py-16 sm:py-22">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-7">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c] block">
                {ui.home.exploreEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {ui.home.exploreHeading}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#b3b3b3] max-w-sm">
              {ui.home.exploreSub}
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5" role="list">
            {ui.home.portals.map((card, idx) => {
              const Icon = portalIcons[card.page as Exclude<PageId, 'beranda'>];
              return (
                <li key={card.page}>
                  <Reveal delayMs={idx * 60} className="h-full">
                    <TiltCard
                      maxTilt={3.8}
                      cursorLabel={ui.cursorOpen}
                      className="finguard-partner-tile rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between gap-5"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate(card.page)}
                        className="text-left w-full h-full flex flex-col justify-between gap-6 relative z-10 group focus-visible:outline-none"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-3">
                              <span className="finguard-tile-icon w-10 h-10 rounded-full border flex items-center justify-center">
                                <Icon className="w-4 h-4" aria-hidden={true} />
                              </span>
                              <span className="font-mono text-xs font-bold uppercase tracking-widest finguard-tile-muted">
                                {ui.home.pageBadge(card.code)}
                              </span>
                            </div>

                            <span
                              className="finguard-tile-arrow w-10 h-10 rounded-full border flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                            {card.title}
                          </h3>
                          <p className="text-sm finguard-tile-muted leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-mono">
                          <span className="font-semibold text-white/90">{card.highlight}</span>
                          <span className="font-bold uppercase tracking-wider text-white">
                            <KineticText text={ui.home.openPage} />
                          </span>
                        </div>
                      </button>
                    </TiltCard>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
};
