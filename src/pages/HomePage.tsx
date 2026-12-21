import React from 'react';
import {
  Award,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import { getPortfolioData, ProjectDetail } from '../data/portfolio';
import { Reveal } from '../components/MotionPrimitives';
import {
  DraggableCellMarquee,
  SectionHeadingRule,
  StickySplitTimeline,
} from '../components/CodyPrimitives';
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

const statIcons = [Briefcase, Award, GraduationCap];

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

      {/* 2. Architectural Cell-Divided Draggable Ticker Strip (Cody Brown Inspired) */}
      <section className="no-print">
        <DraggableCellMarquee
          items={ui.skills.marqueeItems}
          ariaLabel={ui.skills.marqueeAria}
        />
      </section>

      {/* 3. Editorial Micro-Stat Bento Row + Profile Summary & Draggable Showcase Deck */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 space-y-16 sm:space-y-20">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5" role="list">
          {data.stats.map((stat, idx) => {
            const StatIcon = statIcons[idx % statIcons.length];
            return (
              <li key={stat.label}>
                <Reveal delayMs={idx * 75} className="h-full">
                  <div className="cbd-stat-tile rounded-2xl p-6 flex flex-col justify-between gap-4 h-full">
                    <div className="flex items-center justify-between gap-2 relative z-10">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] theme-text-muted">
                        0{idx + 1} · {stat.label}
                      </span>
                      <StatIcon
                        className="w-4 h-4 theme-text-muted opacity-70 shrink-0"
                        aria-hidden={true}
                      />
                    </div>
                    <span
                      className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight relative z-10"
                      style={{ color: 'var(--brand-accent)' }}
                    >
                      {stat.value}
                    </span>
                    <div className="text-xs sm:text-sm theme-text-secondary relative z-10 leading-relaxed">
                      {stat.sublabel}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="space-y-10">
          <SectionHeadingRule
            eyebrow={ui.home.profileEyebrow}
            heading={ui.home.profileHeading}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <p className="text-base sm:text-lg leading-relaxed theme-text-secondary prose-measure">
                  {data.summary}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delayMs={110}>
                <InteractiveHeroDeck
                  projects={data.featuredProjects}
                  onInspect={onInspectProject}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sticky-Split Engineering Workflow Timeline (Live Scroll Rail + Hollow-to-Solid Numerals) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t theme-border">
        <StickySplitTimeline
          eyebrow={ui.home.workflow.eyebrow}
          heading={ui.home.workflow.heading}
          intro={ui.home.workflow.intro}
          ctaLabel={ui.home.workflow.cta}
          onCtaClick={() => onNavigate('proyek')}
          steps={ui.home.workflow.steps}
        />
      </section>
    </div>
  );
};
