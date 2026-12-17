import React from 'react';
import {
  ArrowUpRight,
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

      {/* 2. Key Credentials + Profile Summary & Draggable Showcase Deck */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6 space-y-14">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="list">
          {data.stats.map((stat, idx) => {
            const cardVariantClass =
              idx === 0
                ? 'finguard-stat-orange'
                : idx === 1
                ? 'finguard-stat-black'
                : 'finguard-stat-concrete';
            const valueStyle =
              idx === 0
                ? { color: '#ffffff' }
                : idx === 1
                ? { color: '#ff4b0c' }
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
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-2 h-full ${cardVariantClass}`}
                  >
                    <span
                      className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight relative z-10"
                      style={valueStyle}
                    >
                      {stat.value}
                    </span>
                    <div className="relative z-10">
                      <div className="font-bold text-sm sm:text-base">{stat.label}</div>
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
                className="font-mono text-xs font-semibold uppercase tracking-widest block"
                style={{ color: 'var(--brand-accent)' }}
              >
                {ui.home.profileEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                {ui.home.profileHeading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed theme-text-secondary mt-3 prose-measure">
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

      {/* 3. Explore Portfolio Chapters */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t pt-12 theme-border">
          <div className="space-y-1">
            <span
              className="font-mono text-xs font-semibold uppercase tracking-widest block"
              style={{ color: 'var(--brand-accent)' }}
            >
              {ui.home.exploreEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {ui.home.exploreHeading}
            </h2>
          </div>
          <p className="text-xs sm:text-sm theme-text-secondary max-w-sm">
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
                    className="rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(card.page)}
                      className="text-left w-full h-full flex flex-col justify-between gap-5 relative z-10 group focus-visible:outline-none"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-2.5">
                            <span
                              className="w-9 h-9 rounded-xl border theme-elevated flex items-center justify-center"
                              style={{ color: 'var(--brand-accent)' }}
                            >
                              <Icon className="w-4 h-4" aria-hidden={true} />
                            </span>
                            <span className="font-mono text-xs font-semibold theme-text-muted">
                              {ui.home.pageBadge(card.code)}
                            </span>
                          </div>

                          <span
                            className="finguard-arrow-circle w-9 h-9 rounded-full border theme-elevated flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            style={{ color: 'var(--text-primary)' }}
                            aria-hidden="true"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight">{card.title}</h3>
                        <p className="text-sm theme-text-secondary leading-relaxed">
                          {card.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t theme-border flex items-center justify-between text-xs font-mono">
                        <span style={{ color: 'var(--brand-emerald)' }} className="font-semibold">
                          {card.highlight}
                        </span>
                        <span style={{ color: 'var(--brand-accent)' }} className="font-semibold">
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
      </section>
    </div>
  );
};
