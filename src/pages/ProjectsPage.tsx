import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { portfolioData, ProjectDetail } from '../data/portfolio';
import { KineticText, Magnetic, Reveal, TiltCard } from '../components/MotionPrimitives';
import { PageId } from './types';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  onInspectProject: (project: ProjectDetail) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onInspectProject,
}) => {
  return (
    <div className="page-view-shell max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6 theme-border">
        <div className="space-y-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest block"
            style={{ color: 'var(--brand-accent)' }}
          >
            Halaman 03 — Produk R&amp;D &amp; Sistem Kendali
          </span>
          <h1
            id="page-heading"
            tabIndex={-1}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight outline-none"
          >
            Instrumen &amp; Riset Unggulan
          </h1>
          <p className="text-sm sm:text-base theme-text-secondary prose-measure">
            Klik pada kartu proyek untuk membedah spesifikasi perangkat keras, arsitektur firmware, serta validasi sertifikasi secara lengkap.
          </p>
        </div>
        <span className="font-mono text-xs theme-text-muted shrink-0">
          {portfolioData.featuredProjects.length} Sistem Teruji
        </span>
      </div>

      {/* 3D Tactile Project Cards Grid */}
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
        {portfolioData.featuredProjects.map((project, idx) => (
          <li key={project.id}>
            <Reveal delayMs={idx * 70} className="h-full">
              <TiltCard
                maxTilt={4.2}
                cursorLabel="Bedah →"
                onClick={() => onInspectProject(project)}
                className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 h-full cursor-pointer"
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

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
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
                      aria-label={`Bedah arsitektur ${project.title}`}
                      className="kinetic-trigger shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white shadow-sm"
                      style={{ backgroundColor: 'var(--brand-accent)' }}
                    >
                      <KineticText text="Spesifikasi" />
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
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
            data-cursor="← Pengalaman"
            className="kinetic-trigger inline-flex items-center gap-2 px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <KineticText text="Pengalaman Kerja" />
          </button>
        </Magnetic>

        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate('akademik')}
            data-cursor="Akademik →"
            className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shadow-sm"
            style={{ backgroundColor: 'var(--brand-accent)' }}
          >
            <KineticText text="Lanjut: Akademik & Riset" />
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </Magnetic>
      </div>
    </div>
  );
};
