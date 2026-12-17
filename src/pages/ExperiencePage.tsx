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
    <div className="page-view-shell">
      {/* Full-Bleed Jet Black Finguard Page Masthead */}
      <section className="finguard-dark-band border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c] block">
              {expUi.eyebrow}
            </span>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white outline-none"
            >
              {expUi.heading}
            </h1>
            <p className="text-sm sm:text-base text-[#b3b3b3] prose-measure">
              {expUi.subtitle}
            </p>
          </div>

          {/* Interactive Company Filter Pills */}
          <div className="flex flex-wrap gap-1.5 no-print" role="group" aria-label={expUi.filterAria}>
            <button
              type="button"
              aria-pressed={activeExpId === 'ALL'}
              onClick={() => runScopedTransition(expScopeRef.current, () => setActiveExpId('ALL'))}
              className={`kinetic-trigger px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                activeExpId === 'ALL'
                  ? 'bg-[#ff4b0c] text-white shadow-sm'
                  : 'finguard-dark-pill'
              }`}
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
                  className={`kinetic-trigger px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                    isSelected
                      ? 'bg-[#ff4b0c] text-white shadow-sm'
                      : 'finguard-dark-pill'
                  }`}
                >
                  <KineticText text={exp.company} />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Experience Cards (Finguard Features Flip-to-Black Interactive Rows) */}
      <div ref={expScopeRef} className="space-y-10">
        {visibleExperiences.map((exp, expIdx) => (
          <Reveal key={exp.id} delayMs={expIdx * 60}>
            <article className="rounded-3xl border theme-surface p-6 sm:p-9 space-y-7 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-5 theme-border">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {exp.company}
                  </h2>
                  <p
                    className="text-sm sm:text-base font-bold mt-1.5"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {exp.role}
                  </p>
                </div>
                <span className="finguard-badge-black inline-flex items-center self-start sm:self-center font-mono text-[11px] px-4 py-1.5 rounded-full">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3" role="list">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="finguard-feature-row p-4 sm:p-5 group">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
                      <div className="lg:col-span-4 flex items-center gap-3">
                        <span className="finguard-row-index w-8 h-8 rounded-full bg-[#020202] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
                          0{idx + 1}
                        </span>
                        {item.title && (
                          <h3 className="font-bold text-sm sm:text-base group-hover:translate-x-1 transition-transform duration-300">
                            {item.title}
                          </h3>
                        )}
                      </div>

                      <div className="lg:col-span-8 space-y-2.5">
                        <p className="finguard-row-desc text-sm sm:text-base theme-text-secondary leading-relaxed transition-colors">
                          {item.description}
                        </p>
                        {item.tags && (
                          <ul className="flex flex-wrap gap-1.5" role="list">
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="finguard-row-tag font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-surface transition-colors"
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
            className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-bold uppercase tracking-wide"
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
            className="finguard-split-cta kinetic-trigger"
          >
            <span className="finguard-split-cta-pill px-5 py-2.5 text-xs sm:text-sm shadow-sm">
              <KineticText text={expUi.nextBtn} />
            </span>
            <span className="finguard-split-cta-circle w-10 h-10 shadow-sm">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        </Magnetic>
      </div>
      </div>
    </div>
  );
};
