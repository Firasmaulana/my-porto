import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { getPortfolioData, ProjectDetail } from '../data/portfolio';
import { KineticText, Magnetic, Reveal, TiltCard } from '../components/MotionPrimitives';
import { CodyPillButton, SectionHeadingRule } from '../components/CodyPrimitives';
import { PageId } from './types';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  onInspectProject: (project: ProjectDetail) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onInspectProject,
}) => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];
  const projUi = ui.projects;

  return (
    <div className="page-view-shell max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Editorial Self-Drawing Hairline Header */}
      <SectionHeadingRule
        asH1
        eyebrow={projUi.eyebrow}
        heading={projUi.heading}
        subtitle={projUi.subtitle}
        rightSlot={
          <span className="font-mono text-xs theme-text-muted">
            {projUi.testedCount(data.featuredProjects.length)}
          </span>
        }
      />

      {/* Spotlight-Focus 2-Column Editorial Project Grid (Sibling Blur + 3D Tilt + Frosted Circular "View" Cursor) */}
      <ul className="cbd-spotlight-grid grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" role="list">
        {data.featuredProjects.map((project, idx) => (
          <li key={project.id} className="cbd-project-card">
            <Reveal delayMs={idx * 75} className="h-full">
              <TiltCard
                maxTilt={4.5}
                cursorLabel={ui.cursorView}
                data-cursor-mode="spotlight"
                onClick={() => onInspectProject(project)}
                className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 h-full cursor-pointer group"
              >
                <div className="space-y-4 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs px-3 py-1 rounded-full border theme-elevated">
                      {project.codeName}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: 'var(--brand-emerald)' }}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{project.badge}</span>
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug transition-transform duration-300 group-hover:translate-x-1">
                    {project.title}
                  </h2>
                  <p className="text-sm theme-text-secondary leading-relaxed transition-all duration-300 group-hover:translate-x-1">
                    {project.summary}
                  </p>

                  <dl className="grid grid-cols-2 gap-2.5 pt-1">
                    {project.hardwareSpecs.map((spec) => (
                      <div key={spec.label} className="p-3 rounded-xl theme-elevated border">
                        <dt className="text-[10px] font-mono uppercase theme-text-muted">
                          {spec.label}
                        </dt>
                        <dd className="text-xs font-semibold mt-0.5 truncate" title={spec.value}>
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="space-y-4 pt-4 border-t theme-border relative z-10">
                  <ul className="flex flex-wrap gap-1.5" role="list">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border theme-elevated"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs theme-text-muted truncate min-w-0 flex-1">
                      {project.impact}
                    </span>
                    <CodyPillButton
                      label={projUi.ctaSpecs}
                      variant="primary"
                      ariaLabel={projUi.inspectAria(project.title)}
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectProject(project);
                      }}
                    />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Bottom Prev / Next Page Navigation */}
      <div className="pt-8 border-t theme-border flex items-center justify-between gap-4 no-print">
        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('pengalaman')}
            data-cursor={`← ${ui.routes.pengalaman.label}`}
            className="kinetic-trigger inline-flex items-center gap-2 px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <KineticText text={projUi.prevBtn} />
          </button>
        </Magnetic>

        <Magnetic strength={0.18}>
          <CodyPillButton
            label={projUi.nextBtn}
            variant="primary"
            cursorLabel={`${ui.routes.akademik.label} →`}
            icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
            onClick={() => onNavigate('akademik')}
          />
        </Magnetic>
      </div>
    </div>
  );
};
