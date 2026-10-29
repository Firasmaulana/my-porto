import React, { useState } from 'react';
import {
  Cpu,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Award,
  CheckCircle2,
  Printer,
  Copy,
  Check,
  Terminal,
  Activity,
  Briefcase,
  GraduationCap,
  BookOpen,
  Layers,
  ExternalLink,
  X,
  Sliders,
  Radio,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { portfolioData, ProjectDetail } from './data/portfolio';
import { ThemeToggle } from './components/ThemeToggle';
import { ActivityPhotoGallery } from './components/ActivityPhotoGallery';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('ALL');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const dialogRef = React.useRef<HTMLDialogElement>(null);

  // Scroll progress JS fallback for browsers that do not support CSS animation-timeline: scroll()
  React.useEffect(() => {
    if (typeof window !== 'undefined' && typeof CSS !== 'undefined') {
      if (!CSS.supports('animation-timeline', 'scroll()')) {
        const progressEl = document.getElementById('scroll-progress');
        if (!progressEl) return;
        const onScroll = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const scrolled = window.scrollY;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrolled / scrollable)) : 0;
          progressEl.style.transform = `scaleX(${ratio})`;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
      }
    }
  }, []);

  const openProjectModal = (project: ProjectDetail) => {
    setSelectedProject(project);
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const closeProjectModal = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setLiveAnnouncement(`${label} berhasil disalin ke papan klip.`);
      setTimeout(() => {
        setCopiedField(null);
      }, 2500);
    } catch {
      setLiveAnnouncement(`Gagal menyalin ${label}.`);
    }
  };

  const filteredSkillCategories = portfolioData.skillCategories
    .filter((cat) => selectedSkillCategory === 'ALL' || cat.id === selectedSkillCategory)
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) =>
        skill.toLowerCase().includes(skillQuery.trim().toLowerCase())
      ),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="min-h-screen pcb-grid-bg selection:bg-sky-500/20">
      {/* Decorative Scroll Progress Bar (scroll-progress-indicator guide) */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Centralized Polite Live Region for Clipboard & Filter Status */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a href="#main-heading" className="skip-link visually-hidden">
        Lewati ke konten utama
      </a>

      {/* Sticky Top Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md border-b theme-surface/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border theme-elevated">
              <Cpu className="w-5 h-5" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-xs tracking-wider uppercase block" style={{ color: 'var(--brand-primary)' }}>
                SYS_ID // FML-RND
              </span>
              <span className="font-bold text-sm tracking-tight hidden sm:inline">
                Firas Maulana Lasidi, S.T., M.T.
              </span>
            </div>
          </div>

          <nav aria-label="Utama" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm font-medium theme-text-secondary">
              <li>
                <a href="#profil" className="hover:underline py-1">
                  Profil
                </a>
              </li>
              <li>
                <a href="#proyek" className="hover:underline py-1">
                  R&amp;D Produk
                </a>
              </li>
              <li>
                <a href="#pengalaman" className="hover:underline py-1">
                  Pengalaman &amp; Foto
                </a>
              </li>
              <li>
                <a href="#pendidikan" className="hover:underline py-1">
                  Pendidikan
                </a>
              </li>
              <li>
                <a href="#publikasi" className="hover:underline py-1">
                  Riset &amp; Lab
                </a>
              </li>
              <li>
                <a href="#keahlian" className="hover:underline py-1">
                  Keahlian
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 no-print">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono theme-elevated hover:opacity-90 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cetak CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Landmark */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
        {/* =================================================================
            HERO & EXECUTIVE PROFILE SECTION (Above the fold)
           ================================================================= */}
        <section id="profil" className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Primary Identity & Bio */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border theme-elevated text-xs font-mono">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: 'var(--brand-emerald)' }}
                  aria-hidden="true"
                />
                <span>STATUS: ACTIVE R&amp;D LEAD</span>
                <span className="opacity-40">|</span>
                <span style={{ color: 'var(--brand-primary)' }}>
                  ESP32-S3 • FreeRTOS • C++17 • Renewable Energy (MPPT PV)
                </span>
              </div>

              <div className="space-y-3">
                <h1
                  id="main-heading"
                  tabIndex={-1}
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight outline-none"
                >
                  {portfolioData.name}
                </h1>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-base sm:text-xl font-semibold" style={{ color: 'var(--brand-primary)' }}>
                  <span>{portfolioData.titles[0]}</span>
                  <span className="opacity-50 hidden sm:inline">•</span>
                  <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--brand-emerald)' }}>
                    <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {portfolioData.titles[1]}
                  </span>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed theme-text-secondary">
                {portfolioData.summary}
              </p>

              {/* Contact & Quick Actions Bar */}
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm text-white shadow-sm transition-transform active:scale-95"
                  style={{ backgroundColor: 'var(--brand-primary-light)' }}
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Hubungi via Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(portfolioData.contact.email, 'Email')}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-mono theme-surface hover:opacity-90"
                >
                  {copiedField === 'Email' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'Email' ? 'Email Tersalin!' : portfolioData.contact.email}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(portfolioData.contact.phone, 'Nomor Telepon')}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-mono theme-surface hover:opacity-90"
                >
                  {copiedField === 'Nomor Telepon' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'Nomor Telepon' ? 'Nomor Tersalin!' : portfolioData.contact.phone}</span>
                </button>

                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-pill inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-medium theme-surface hover:opacity-90"
                >
                  <Linkedin className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono theme-text-secondary pt-1">
                <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>Domisili: {portfolioData.contact.location}</span>
              </div>
            </div>

            {/* Right Column: Hardware Telemetry Diagnostic Panel */}
            <aside
              aria-label="Ringkasan Spesifikasi Insinyur"
              className="lg:col-span-4 rounded-2xl border p-5 sm:p-6 theme-surface shadow-lg space-y-5"
            >
              <div className="flex items-center justify-between border-b pb-3 theme-border">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-wider uppercase">
                    DIAGNOSTIC // SPEC_SHEET
                  </span>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded theme-elevated">
                  REV 2026.10
                </span>
              </div>

              <dl className="space-y-3 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b theme-border">
                  <dt className="theme-text-secondary">SPECIALIZATION</dt>
                  <dd className="font-semibold text-right" style={{ color: 'var(--brand-emerald)' }}>
                    Energi Terbarukan (PV)
                  </dd>
                </div>
                <div className="flex justify-between py-1.5 border-b theme-border">
                  <dt className="theme-text-secondary">PRIMARY MCU</dt>
                  <dd className="font-semibold text-right">ESP32-S3 (Octal PSRAM)</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b theme-border">
                  <dt className="theme-text-secondary">FIRMWARE STACK</dt>
                  <dd className="font-semibold text-right">C++17 • FreeRTOS • LVGL v8</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b theme-border">
                  <dt className="theme-text-secondary">CONTROL &amp; AI</dt>
                  <dd className="font-semibold text-right">PID • Explicit MPC • BO-DRL</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b theme-border">
                  <dt className="theme-text-secondary">POWER &amp; SIM</dt>
                  <dd className="font-semibold text-right">PVSyst • INA226 • MAX17048</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="theme-text-secondary">CERTIFICATION</dt>
                  <dd className="font-semibold text-right" style={{ color: 'var(--brand-primary)' }}>
                    KLH RI Verified (Aug 2025)
                  </dd>
                </div>
              </dl>

              <div className="p-3 rounded-xl theme-elevated border text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-mono font-semibold" style={{ color: 'var(--brand-amber)' }}>
                  <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>TESIS ENERGI TERBARUKAN (S2)</span>
                </div>
                <p className="theme-text-secondary leading-relaxed">
                  Hybrid Bayesian Optimization &amp; Deep Reinforcement Learning untuk peningkatan MPPT sistem PV di bawah kondisi dinamis.
                </p>
              </div>
            </aside>
          </div>

          {/* Key Metric Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" role="list">
            {portfolioData.stats.map((stat) => (
              <li
                key={stat.label}
                className="p-5 rounded-xl border theme-surface flex flex-col justify-between gap-2"
              >
                <span
                  className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  {stat.value}
                </span>
                <div>
                  <div className="font-semibold text-sm">{stat.label}</div>
                  <div className="text-xs theme-text-secondary mt-0.5">{stat.sublabel}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* =================================================================
            FEATURED R&D SYSTEMS & ENGINEERING PROJECTS
           ================================================================= */}
        <section id="proyek" className="deferred-section space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4 theme-border">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Radio className="w-4 h-4" aria-hidden="true" />
                <span>SECTION 01 // COMMERCIAL R&amp;D &amp; RENEWABLE ENERGY PORTFOLIO</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Instrumen Teruji &amp; Inovasi Sistem Kendali
              </h2>
            </div>
            <p className="text-sm theme-text-secondary max-w-md">
              Klik tombol spesifikasi teknis pada setiap kartu untuk melihat detail arsitektur perangkat keras, sensor, dan dampak komersial.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
            {portfolioData.featuredProjects.map((project) => (
              <li
                key={project.id}
                className="rounded-2xl border theme-surface p-6 flex flex-col justify-between gap-6 transition-shadow hover:shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs px-2.5 py-1 rounded border theme-elevated">
                      {project.codeName}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-full border"
                      style={{
                        color: 'var(--brand-emerald)',
                        borderColor: 'color-mix(in oklab, var(--brand-emerald) 40%, transparent)',
                      }}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug">{project.title}</h3>
                  <p className="text-sm theme-text-secondary leading-relaxed">{project.summary}</p>

                  {/* Mini Hardware Specs Grid */}
                  <dl className="grid grid-cols-2 gap-2.5 pt-2">
                    {project.hardwareSpecs.map((spec) => (
                      <div key={spec.label} className="p-2.5 rounded-lg theme-elevated border">
                        <dt className="font-mono text-[10px] uppercase tracking-wider theme-text-secondary">
                          {spec.label}
                        </dt>
                        <dd className="font-mono text-xs font-semibold mt-0.5 truncate" title={spec.value}>
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="space-y-4 pt-2 border-t theme-border">
                  <ul className="flex flex-wrap gap-1.5" role="list">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded border theme-elevated"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium theme-text-secondary line-clamp-1">
                      {project.impact}
                    </span>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      aria-label={`Bedah arsitektur ${project.title}`}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border theme-elevated hover:opacity-90 transition-opacity"
                      style={{ color: 'var(--brand-primary)' }}
                    >
                      <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bedah Arsitektur</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* =================================================================
            PROFESSIONAL WORK EXPERIENCE SECTION (WITH PHOTO TEMPLATES)
           ================================================================= */}
        <section id="pengalaman" className="deferred-section space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4 theme-border">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>SECTION 02 // PROFESSIONAL WORK EXPERIENCE &amp; FIELD DOCUMENTATION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Pengalaman Kerja Profesional</h2>
            </div>
            <p className="text-sm theme-text-secondary max-w-md">
              Dilengkapi slot dokumentasi visual kegiatan untuk setiap pengalaman kerja. Anda dapat menguji tampilan foto secara langsung melalui tombol pratinjau.
            </p>
          </div>

          <div className="space-y-10">
            {portfolioData.experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border theme-surface p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4 theme-border">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold">{exp.company}</h3>
                    <p className="text-base font-semibold mt-0.5" style={{ color: 'var(--brand-primary)' }}>
                      {exp.role}
                    </p>
                  </div>
                  <span className="inline-flex items-center self-start sm:self-center font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border theme-elevated">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-5" role="list">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="space-y-2">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 shrink-0 mt-0.5"
                          style={{ color: 'var(--brand-emerald)' }}
                          aria-hidden="true"
                        />
                        <div className="space-y-1.5 flex-1">
                          {item.title && (
                            <h4 className="font-bold text-base">{item.title}</h4>
                          )}
                          <p className="text-sm sm:text-base theme-text-secondary leading-relaxed">
                            {item.description}
                          </p>
                          {item.tags && (
                            <ul className="flex flex-wrap gap-1.5 pt-1" role="list">
                              {item.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="font-mono text-[11px] px-2 py-0.5 rounded border theme-elevated"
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

                {/* Template Galeri Dokumentasi Kegiatan per Pengalaman Kerja */}
                <ActivityPhotoGallery
                  photos={exp.activityPhotos}
                  sectionLabel={exp.company}
                />
              </article>
            ))}
          </div>
        </section>

        {/* =================================================================
            EDUCATION SECTION
           ================================================================= */}
        <section id="pendidikan" className="deferred-section space-y-8">
          <div className="border-b pb-4 theme-border">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>SECTION 03 // ACADEMIC BACKGROUND</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">Pendidikan</h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {portfolioData.education.map((edu) => (
              <li
                key={edu.id}
                className="rounded-2xl border theme-surface p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-mono text-xs px-2.5 py-1 rounded border theme-elevated">
                      {edu.period}
                    </span>
                    {edu.gpa && (
                      <span
                        className="font-mono text-xs font-bold px-2.5 py-1 rounded"
                        style={{
                          backgroundColor: 'color-mix(in oklab, var(--brand-primary) 15%, transparent)',
                          color: 'var(--brand-primary)',
                        }}
                      >
                        IPK: {edu.gpa}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold">{edu.institution}</h3>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--brand-primary)' }}>
                      {edu.degree}
                    </p>
                    {edu.specialization && (
                      <p
                        className="text-xs font-mono font-semibold mt-1"
                        style={{ color: 'var(--brand-emerald)' }}
                      >
                        {edu.specialization}
                      </p>
                    )}
                    {edu.yudisium && (
                      <p className="text-xs font-mono theme-text-secondary mt-1">
                        {edu.yudisium}
                      </p>
                    )}
                  </div>

                  {edu.researchTitle && (
                    <div className="p-3.5 rounded-xl border theme-elevated space-y-1.5 mt-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider font-semibold block" style={{ color: 'var(--brand-emerald)' }}>
                        {edu.researchType}
                      </span>
                      <p className="text-xs sm:text-sm leading-relaxed font-medium">
                        “{edu.researchTitle}”
                      </p>
                      {edu.accuracyMetric && (
                        <span className="inline-block font-mono text-xs font-bold pt-1" style={{ color: 'var(--brand-amber)' }}>
                          {edu.accuracyMetric}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* =================================================================
            SCIENTIFIC PUBLICATIONS, RESEARCH & ORGANIZATIONS
           ================================================================= */}
        <section id="publikasi" className="deferred-section space-y-8">
          <div className="border-b pb-4 theme-border">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>SECTION 04 // SCIENTIFIC PUBLICATIONS &amp; LAB LEADERSHIP</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">
              Publikasi Ilmiah, Riset &amp; Organisasi
            </h2>
          </div>

          <div className="space-y-10">
            {/* Publications Grid */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
                <span>Publikasi &amp; Riset Akademik</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.publications.map((pub) => (
                  <li key={pub.id} className="rounded-2xl border theme-surface p-6 space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span
                          className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded border"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          {pub.role}
                        </span>
                        {pub.date && (
                          <span className="font-mono text-xs theme-text-secondary">{pub.date}</span>
                        )}
                      </div>
                      <h4 className="font-bold text-base sm:text-lg leading-snug">“{pub.title}”</h4>
                      <p className="text-xs sm:text-sm font-medium theme-text-secondary">{pub.venue}</p>
                    </div>
                    <ul className="flex flex-wrap gap-1.5 pt-3 border-t theme-border" role="list">
                      {pub.tags.map((t) => (
                        <li key={t} className="font-mono text-[11px] px-2 py-0.5 rounded theme-elevated border">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>

            {/* Organizations & Lab Experience with Photo Slots */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Wrench className="w-5 h-5" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>Laboratorium &amp; Kelompok Riset</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.organizations.map((org) => (
                  <li key={org.id} className="rounded-2xl border theme-surface p-6 space-y-5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded theme-elevated border">
                          {org.institution}
                        </span>
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: 'var(--brand-emerald)' }}
                        >
                          {org.role}
                        </span>
                      </div>
                      <h4 className="font-bold text-lg">{org.name}</h4>
                      <ul className="space-y-2 text-sm theme-text-secondary list-disc pl-5">
                        {org.points.map((pt, i) => (
                          <li key={i} className="leading-relaxed">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ActivityPhotoGallery
                      photos={org.activityPhotos}
                      sectionLabel={org.name}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* =================================================================
            TECHNICAL SKILLS MATRIX WITH INTERACTIVE FILTER (<search>)
           ================================================================= */}
        <section id="keahlian" className="deferred-section space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-4 theme-border">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>SECTION 05 // TECHNICAL &amp; ENGINEERING COMPETENCIES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Matriks Keahlian (Skills)</h2>
            </div>

            {/* Semantic <search> element per modern HTML guidelines */}
            <search className="w-full md:w-72">
              <label htmlFor="skill-search" className="visually-hidden">
                Cari keahlian atau komponen perangkat keras
              </label>
              <input
                id="skill-search"
                type="search"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="Cari: MPPT, PVSyst, ESP32-S3, PID..."
                className="w-full px-3.5 py-2 rounded-lg border theme-surface text-sm font-mono placeholder:opacity-60"
              />
            </search>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori keahlian">
            <button
              type="button"
              aria-pressed={selectedSkillCategory === 'ALL'}
              onClick={() => setSelectedSkillCategory('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                selectedSkillCategory === 'ALL' ? 'text-white' : 'theme-surface'
              }`}
              style={
                selectedSkillCategory === 'ALL'
                  ? { backgroundColor: 'var(--brand-primary-light)', borderColor: 'var(--brand-primary)' }
                  : undefined
              }
            >
              Semua Modul ({portfolioData.skillCategories.length})
            </button>
            {portfolioData.skillCategories.map((cat) => {
              const isSelected = selectedSkillCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSkillCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                    isSelected ? 'text-white' : 'theme-surface'
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: 'var(--brand-primary-light)', borderColor: 'var(--brand-primary)' }
                      : undefined
                  }
                >
                  {cat.category}
                </button>
              );
            })}
          </div>

          {filteredSkillCategories.length === 0 ? (
            <div className="p-8 rounded-2xl border theme-surface text-center space-y-2">
              <p className="font-mono text-sm">
                Tidak ditemukan keahlian yang cocok dengan kata kunci &ldquo;{skillQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSkillQuery('');
                  setSelectedSkillCategory('ALL');
                }}
                className="text-xs font-mono underline"
                style={{ color: 'var(--brand-primary)' }}
              >
                Reset filter pencarian
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {filteredSkillCategories.map((cat) => (
                <li
                  key={cat.id}
                  className="rounded-2xl border theme-surface p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold" style={{ color: 'var(--brand-primary)' }}>
                        {cat.code}
                      </span>
                      <span className="font-mono text-xs theme-text-secondary">
                        {cat.skills.length} item
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{cat.category}</h3>
                    <p className="text-xs theme-text-secondary">{cat.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-2 pt-2" role="list">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="px-3 py-1.5 rounded-lg border theme-elevated font-mono text-xs font-medium"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* =================================================================
          NATIVE <dialog> FOR HARDWARE ARCHITECTURE INSPECTION
         ================================================================= */}
      <dialog
        ref={dialogRef}
        className="spec-dialog"
        aria-labelledby="modal-project-title"
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeProjectModal();
          }
        }}
      >
        {selectedProject && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b pb-4 theme-border">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded border theme-elevated">
                    {selectedProject.codeName}
                  </span>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--brand-emerald)' }}
                  >
                    {selectedProject.badge}
                  </span>
                </div>
                <h2 id="modal-project-title" className="text-xl sm:text-2xl font-bold">
                  {selectedProject.title}
                </h2>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Tutup dialog spesifikasi"
                  className="p-2 rounded-lg border theme-elevated hover:opacity-80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base theme-text-secondary leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold" style={{ color: 'var(--brand-primary)' }}>
                  Arsitektur Teknis &amp; Implementasi R&amp;D
                </h3>
                <ul className="space-y-2 text-sm theme-text-secondary list-disc pl-5">
                  {selectedProject.architectureHighlights.map((hl, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold" style={{ color: 'var(--brand-primary)' }}>
                  Spesifikasi Perangkat Keras &amp; Modul
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.hardwareSpecs.map((spec) => (
                    <div key={spec.label} className="p-3 rounded-xl border theme-elevated">
                      <dt className="font-mono text-[11px] uppercase theme-text-secondary">
                        {spec.label}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm font-semibold mt-0.5">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-3.5 rounded-xl border theme-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold" style={{ color: 'var(--brand-emerald)' }}>
                  OUTPUT &amp; VALIDASI:
                </span>
                <span className="text-xs sm:text-sm font-medium">{selectedProject.impact}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t theme-border">
              <form method="dialog">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg font-mono text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--brand-primary-light)' }}
                >
                  Tutup Spesifikasi
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>

      {/* =================================================================
          FOOTER LANDMARK
         ================================================================= */}
      <footer className="border-t theme-surface mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-bold text-sm">{portfolioData.name}</p>
            <p className="text-xs theme-text-secondary font-mono">
              Embedded Systems &amp; IoT R&amp;D Engineer • Magister Teknik Elektro (Spesialisasi Energi Terbarukan)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono theme-text-secondary">
            <a href={`mailto:${portfolioData.contact.email}`} className="hover:underline">
              {portfolioData.contact.email}
            </a>
            <span>•</span>
            <a href={`tel:${portfolioData.contact.phone}`} className="hover:underline">
              {portfolioData.contact.phone}
            </a>
            <span>•</span>
            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
