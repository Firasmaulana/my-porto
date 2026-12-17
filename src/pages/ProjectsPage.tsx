import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { getPortfolioData, ProjectDetail } from '../data/portfolio';
import { KineticText, Magnetic, Reveal, TiltCard } from '../components/MotionPrimitives';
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
    <div className="page-view-shell">
      {/* Full-Bleed Jet Black Finguard Page Masthead */}
      <section className="finguard-dark-band border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c] block">
              {projUi.eyebrow}
            </span>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white outline-none"
            >
              {projUi.heading}
            </h1>
            <p className="text-sm sm:text-base text-[#b3b3b3] prose-measure">
              {projUi.subtitle}
            </p>
          </div>
          <span className="finguard-badge-orange font-mono text-[11px] px-4 py-1.5 rounded-full shrink-0 self-start md:self-auto">
            {projUi.testedCount(data.featuredProjects.length)}
          </span>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* 3D Tactile Project Cards Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
          {data.featuredProjects.map((project, idx) => (
            <li key={project.id}>
              <Reveal delayMs={idx * 70} className="h-full">
                <TiltCard
                  maxTilt={4.2}
                  cursorLabel={ui.deck.cursorSpecs}
                  onClick={() => onInspectProject(project)}
                  className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 h-full cursor-pointer"
                >
                  <div className="space-y-4 relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="finguard-badge-black font-mono text-[10px] px-3 py-1 rounded-full">
                        {project.codeName}
                      </span>
                      <span className="finguard-badge-orange inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded-full">
                        <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                        <span>{project.badge}</span>
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                      {project.title}
                    </h2>
                    <p className="text-sm theme-text-secondary leading-relaxed">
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
                      <span className="text-xs theme-text-muted truncate">{project.impact}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectProject(project);
                        }}
                        aria-label={projUi.inspectAria(project.title)}
                        className="finguard-split-cta kinetic-trigger shrink-0"
                      >
                        <span className="finguard-split-cta-pill px-4 py-2 text-[11px] shadow-sm">
                          <KineticText text={projUi.ctaSpecs} />
                        </span>
                        <span className="finguard-split-cta-circle w-8 h-8 shadow-sm">
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </button>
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
              className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-bold uppercase tracking-wide"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <KineticText text={projUi.prevBtn} />
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onNavigate('akademik')}
              data-cursor={`${ui.routes.akademik.label} →`}
              className="finguard-split-cta kinetic-trigger"
            >
              <span className="finguard-split-cta-pill px-5 py-2.5 text-xs sm:text-sm shadow-sm">
                <KineticText text={projUi.nextBtn} />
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
