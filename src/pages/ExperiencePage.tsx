import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getPortfolioData } from '../data/portfolio';
import { ActivityPhotoGallery } from '../components/ActivityPhotoGallery';
import { KineticText, Magnetic, Reveal } from '../components/MotionPrimitives';
import { PageId } from './types';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
  runScopedTransition: (el: HTMLElement | null, fn: () => void) => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({
  onNavigate,
  runScopedTransition,
}) => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];
  const expUi = ui.experience;

  const [activeExpId, setActiveExpId] = useState<string>('ALL');
  const expScopeRef = useRef<HTMLDivElement>(null);

  const visibleExperiences = data.experiences.filter(
    (exp) => activeExpId === 'ALL' || exp.id === activeExpId
  );

  return (
    <div className="page-view-shell max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b pb-6 theme-border">
        <div className="space-y-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest block"
            style={{ color: 'var(--brand-accent)' }}
          >
            {expUi.eyebrow}
          </span>
          <h1
            id="page-heading"
            tabIndex={-1}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight outline-none"
          >
            {expUi.heading}
          </h1>
          <p className="text-sm sm:text-base theme-text-secondary prose-measure">
            {expUi.subtitle}
          </p>
        </div>

        {/* Interactive Company Filter Pills */}
        <div className="flex flex-wrap gap-1.5 no-print" role="group" aria-label={expUi.filterAria}>
          <button
            type="button"
            aria-pressed={activeExpId === 'ALL'}
            onClick={() => runScopedTransition(expScopeRef.current, () => setActiveExpId('ALL'))}
            className={`kinetic-trigger px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
              activeExpId === 'ALL' ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
            }`}
            style={
              activeExpId === 'ALL'
                ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                : undefined
            }
          >
            <KineticText text={expUi.allLabel(data.experiences.length)} />
          </button>
          {data.experiences.map((exp) => {
            const isSelected = activeExpId === exp.id;
            return (
              <button
                key={exp.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  runScopedTransition(expScopeRef.current, () => setActiveExpId(exp.id))
                }
                className={`kinetic-trigger px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                  isSelected ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
                }`}
                style={
                  isSelected
                    ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                    : undefined
                }
              >
                <KineticText text={exp.company} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Experience Cards */}
      <div ref={expScopeRef} className="space-y-10">
        {visibleExperiences.map((exp, expIdx) => (
          <Reveal key={exp.id} delayMs={expIdx * 60}>
            <article className="rounded-3xl border theme-surface p-6 sm:p-9 space-y-7 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-5 theme-border">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    {exp.company}
                  </h2>
                  <p
                    className="text-sm sm:text-base font-semibold mt-1"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {exp.role}
                  </p>
                </div>
                <span className="inline-flex items-center self-start sm:self-center font-mono text-xs font-semibold px-3.5 py-1.5 rounded-full border theme-elevated">
                  {exp.period}
                </span>
              </div>

              <ul className="divide-y theme-border" role="list">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="py-5 first:pt-1 last:pb-1 group">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
                      <div className="lg:col-span-4 flex items-baseline gap-3">
                        <span
                          className="font-mono text-xs font-semibold shrink-0"
                          style={{ color: 'var(--brand-accent)' }}
                        >
                          0{idx + 1}
                        </span>
                        {item.title && (
                          <h3 className="font-bold text-sm sm:text-base group-hover:translate-x-1 transition-transform duration-300">
                            {item.title}
                          </h3>
                        )}
                      </div>

                      <div className="lg:col-span-8 space-y-2.5">
                        <p className="text-sm sm:text-base theme-text-secondary leading-relaxed">
                          {item.description}
                        </p>
                        {item.tags && (
                          <ul className="flex flex-wrap gap-1.5" role="list">
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-elevated"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <ActivityPhotoGallery photos={exp.activityPhotos} sectionLabel={exp.company} />
            </article>
          </Reveal>
        ))}
      </div>

      {/* Bottom Prev / Next Page Navigation */}
      <div className="pt-8 border-t theme-border flex items-center justify-between gap-4 no-print">
        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            data-cursor={`← ${ui.routes.beranda.label}`}
            className="kinetic-trigger inline-flex items-center gap-2 px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <KineticText text={expUi.prevBtn} />
          </button>
        </Magnetic>

        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('proyek')}
            data-cursor={`${ui.routes.proyek.label} →`}
            className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shadow-sm"
            style={{ backgroundColor: 'var(--brand-accent)' }}
          >
            <KineticText text={expUi.nextBtn} />
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </Magnetic>
      </div>
    </div>
  );
};
