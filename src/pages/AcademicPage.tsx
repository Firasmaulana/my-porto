import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Award, GraduationCap, Wrench, Zap } from 'lucide-react';
import { getPortfolioData } from '../data/portfolio';
import { ActivityPhotoGallery } from '../components/ActivityPhotoGallery';
import { KineticText, Magnetic, Reveal, TiltCard } from '../components/MotionPrimitives';
import { PageId } from './types';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface AcademicPageProps {
  onNavigate: (page: PageId) => void;
  runScopedTransition: (el: HTMLElement | null, fn: () => void) => void;
}

type AcademicTab = 'ALL' | 'pendidikan' | 'publikasi' | 'organisasi';

export const AcademicPage: React.FC<AcademicPageProps> = ({
  onNavigate,
  runScopedTransition,
}) => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];
  const acadUi = ui.academic;

  const [activeTab, setActiveTab] = useState<AcademicTab>('ALL');
  const scopeRef = useRef<HTMLDivElement>(null);

  const tabs: { id: AcademicTab; label: string }[] = [
    { id: 'ALL', label: acadUi.tabs.all },
    { id: 'pendidikan', label: acadUi.tabs.education },
    { id: 'publikasi', label: acadUi.tabs.publications },
    { id: 'organisasi', label: acadUi.tabs.organizations },
  ];

  return (
    <div className="page-view-shell">
      {/* Full-Bleed Jet Black Finguard Page Masthead */}
      <section className="finguard-dark-band border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c] block">
              {acadUi.eyebrow}
            </span>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white outline-none"
            >
              {acadUi.heading}
            </h1>
            <p className="text-sm sm:text-base text-[#b3b3b3] prose-measure">
              {acadUi.subtitle}
            </p>
          </div>

          {/* Interactive Sub-Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 no-print" role="group" aria-label={acadUi.filterAria}>
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => runScopedTransition(scopeRef.current, () => setActiveTab(tab.id))}
                  className={`kinetic-trigger px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                    isSelected
                      ? 'bg-[#ff4b0c] text-white shadow-sm'
                      : 'finguard-dark-pill'
                  }`}
                >
                  <KineticText text={tab.label} />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">

      <div ref={scopeRef} className="space-y-14">
        {/* 1. Education Section */}
        {(activeTab === 'ALL' || activeTab === 'pendidikan') && (
          <section className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <GraduationCap className="w-5 h-5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
              <span>{acadUi.educationHeading}</span>
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
              {data.education.map((edu, idx) => (
                <li key={edu.id}>
                  <Reveal delayMs={idx * 70} className="h-full">
                    <TiltCard
                      maxTilt={3.5}
                      className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 h-full"
                    >
                      <div className="space-y-3.5 relative z-10">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border theme-elevated">
                            {edu.period}
                          </span>
                          {edu.gpa && (
                            <span
                              className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
                              style={{ backgroundColor: 'var(--brand-accent)' }}
                            >
                              {acadUi.gpaPrefix} {edu.gpa}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-lg font-bold">{edu.institution}</h3>
                          <p
                            className="text-sm font-semibold mt-0.5"
                            style={{ color: 'var(--brand-accent)' }}
                          >
                            {edu.degree}
                          </p>
                          {edu.specialization && (
                            <p
                              className="text-xs font-semibold mt-1.5 inline-flex items-center gap-1"
                              style={{ color: 'var(--brand-emerald)' }}
                            >
                              <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{edu.specialization}</span>
                            </p>
                          )}
                          {edu.yudisium && (
                            <p className="text-xs font-mono theme-text-muted mt-1">
                              {edu.yudisium}
                            </p>
                          )}
                        </div>

                        {edu.researchTitle && (
                          <div className="p-4 rounded-2xl border theme-elevated space-y-1.5">
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider font-bold block"
                              style={{ color: 'var(--brand-emerald)' }}
                            >
                              {edu.researchType}
                            </span>
                            <p className="text-xs sm:text-sm leading-relaxed font-medium">
                              “{edu.researchTitle}”
                            </p>
                            {edu.accuracyMetric && (
                              <span
                                className="inline-block font-mono text-xs font-bold pt-0.5"
                                style={{ color: 'var(--brand-amber)' }}
                              >
                                {edu.accuracyMetric}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </TiltCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 2. Publications Section (Finguard Concrete Editorial Quote Style) */}
        {(activeTab === 'ALL' || activeTab === 'publikasi') && (
          <section className="rounded-3xl p-6 sm:p-9 finguard-concrete-band border theme-border space-y-6">
            <div className="flex items-center justify-between gap-4 border-b theme-border pb-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#ff4b0c]" aria-hidden="true" />
                <span>{acadUi.publicationsHeading}</span>
              </h2>
              <span
                aria-hidden="true"
                className="font-display text-5xl sm:text-6xl font-extrabold leading-none text-[#ff4b0c] select-none"
              >
                ”
              </span>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
              {data.publications.map((pub, idx) => (
                <li key={pub.id}>
                  <Reveal delayMs={idx * 70} className="h-full">
                    <TiltCard
                      maxTilt={3.5}
                      className="rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between h-full"
                    >
                      <div className="space-y-2.5 relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="finguard-badge-orange font-mono text-[10px] px-3 py-1 rounded-full">
                            {pub.role}
                          </span>
                          {pub.date && (
                            <span className="font-mono text-xs theme-text-muted">{pub.date}</span>
                          )}
                        </div>
                        <h3 className="font-bold text-base sm:text-lg leading-snug">
                          “{pub.title}”
                        </h3>
                        <p className="text-xs sm:text-sm font-medium theme-text-secondary">
                          {pub.venue}
                        </p>
                        {pub.note && (
                          <p
                            className="text-xs font-semibold pt-1"
                            style={{ color: 'var(--brand-accent)' }}
                          >
                            {pub.note}
                          </p>
                        )}
                      </div>
                      <ul
                        className="flex flex-wrap gap-1.5 pt-3 border-t theme-border relative z-10"
                        role="list"
                      >
                        {pub.tags.map((t) => (
                          <li
                            key={t}
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-elevated"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </TiltCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 3. Organizations & Labs Section */}
        {(activeTab === 'ALL' || activeTab === 'organisasi') && (
          <section className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Wrench className="w-5 h-5" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
              <span>{acadUi.organizationsHeading}</span>
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
              {data.organizations.map((org, idx) => (
                <li key={org.id}>
                  <Reveal delayMs={idx * 70} className="h-full">
                    <div className="rounded-3xl border theme-surface p-6 sm:p-7 space-y-5 flex flex-col justify-between h-full shadow-sm">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-mono text-xs px-3 py-0.5 rounded-full theme-elevated border">
                            {org.institution}
                          </span>
                          <span
                            className="font-mono text-xs font-semibold"
                            style={{ color: 'var(--brand-emerald)' }}
                          >
                            {org.role}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg">{org.name}</h3>
                        <ul className="space-y-2 text-sm theme-text-secondary list-disc pl-5">
                          {org.points.map((pt, i) => (
                            <li key={i} className="leading-relaxed">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ActivityPhotoGallery photos={org.activityPhotos} sectionLabel={org.name} />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Bottom Prev / Next Page Navigation */}
      <div className="pt-8 border-t theme-border flex items-center justify-between gap-4 no-print">
        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('proyek')}
            data-cursor={`← ${ui.routes.proyek.label}`}
            className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-bold uppercase tracking-wide"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <KineticText text={acadUi.prevBtn} />
          </button>
        </Magnetic>

        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('keahlian')}
            data-cursor={`${ui.routes.keahlian.label} →`}
            className="finguard-split-cta kinetic-trigger"
          >
            <span className="finguard-split-cta-pill px-5 py-2.5 text-xs sm:text-sm shadow-sm">
              <KineticText text={acadUi.nextBtn} />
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
