import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getPortfolioData } from '../data/portfolio';
import { ActivityPhotoGallery } from '../components/ActivityPhotoGallery';
import { KineticText, Magnetic, Reveal } from '../components/MotionPrimitives';
import {
  CodyPillButton,
  ExpandableIndexRow,
  SectionHeadingRule,
} from '../components/CodyPrimitives';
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
    <div className="page-view-shell max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Editorial Self-Drawing Hairline Header + Filter Pills */}
      <SectionHeadingRule
        asH1
        eyebrow={expUi.eyebrow}
        heading={expUi.heading}
        subtitle={expUi.subtitle}
        rightSlot={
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
        }
      />

      {/* Experience Cards with Cody Brown Hairline Expandable Index + Floating Hover Preview */}
      <div ref={expScopeRef} className="space-y-12">
        {visibleExperiences.map((exp, expIdx) => (
          <Reveal key={exp.id} delayMs={expIdx * 70}>
            <article className="rounded-3xl border theme-surface p-6 sm:p-9 space-y-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

              <div>
                {exp.highlights.map((item, idx) => {
                  const previewPhoto =
                    exp.activityPhotos.length > 0
                      ? exp.activityPhotos[idx % exp.activityPhotos.length]
                      : undefined;
                  return (
                    <ExpandableIndexRow
                      key={idx}
                      indexLabel={`0${idx + 1}`}
                      title={item.title ?? exp.role}
                      summary={item.description}
                      description={item.description}
                      tags={item.tags}
                      previewImageSrc={previewPhoto?.imageUrl || undefined}
                      previewImageAlt={previewPhoto?.title}
                      defaultOpen={idx === 0}
                    />
                  );
                })}
              </div>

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
          <CodyPillButton
            label={expUi.nextBtn}
            variant="primary"
            cursorLabel={`${ui.routes.proyek.label} →`}
            icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
            onClick={() => onNavigate('proyek')}
          />
        </Magnetic>
      </div>
    </div>
  );
};
