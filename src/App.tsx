import React, { useState, useRef, useEffect } from 'react';
import Lenis from 'lenis';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Printer,
  Copy,
  Check,
  ExternalLink,
  X,
  ArrowUpRight,
  Zap,
  ShieldCheck,
  Pause,
  Play,
  Award,
  Wrench,
} from 'lucide-react';
import { portfolioData, ProjectDetail } from './data/portfolio';
import { ThemeToggle } from './components/ThemeToggle';
import { ActivityPhotoGallery } from './components/ActivityPhotoGallery';
import {
  CustomCursor,
  Magnetic,
  KineticText,
  TiltCard,
  Reveal,
  PixelTrailCanvas,
  prefersReducedMotion,
} from './components/MotionPrimitives';
import { InteractiveHeroDeck } from './components/InteractiveHeroDeck';
import { FloatingMinimap, MinimapSection } from './components/FloatingMinimap';

const navSections: MinimapSection[] = [
  { id: 'profil', label: 'Profil' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'proyek', label: 'Produk R&D' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'publikasi', label: 'Publikasi' },
  { id: 'keahlian', label: 'Keahlian' },
];

const marqueeItems = [
  'ESP32-S3 (Octal PSRAM)',
  'FreeRTOS & C++17',
  'AQMS Sertifikasi KLH RI',
  'HVAS Digital Flow Recorder (DFR25-A0)',
  'Hybrid BO-DRL MPPT Fotovoltaik',
  'Simulasi PVSyst',
  'Closed-Loop PID & Explicit MPC',
  'LVGL v8 Embedded GUI',
  'EasyEDA Custom PCB & SMD',
  'ADS1115 16-Bit ADC',
  'Encrypted Wi-Fi / BLE OTA',
  'Computer Vision 96,67%',
];

export const App: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('ALL');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');
  const [isMarqueePaused, setIsMarqueePaused] = useState<boolean>(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const skillsScopeRef = useRef<HTMLDivElement>(null);
  const expScopeRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis buttery-smooth inertial scroll (respecting prefers-reduced-motion)
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress JS fallback for browsers without CSS animation-timeline: scroll()
  useEffect(() => {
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

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  // Element-scoped view transitions when supported (scoped-component-transitions guide)
  const runScopedTransition = (scopeEl: HTMLElement | null, updateFn: () => void) => {
    if (
      scopeEl &&
      'startViewTransition' in Element.prototype &&
      typeof (scopeEl as unknown as { startViewTransition?: (cb: () => void) => { ready: Promise<void> } })
        .startViewTransition === 'function'
    ) {
      const transition = (
        scopeEl as unknown as { startViewTransition: (cb: () => void) => { ready: Promise<void> } }
      ).startViewTransition(() => {
        updateFn();
      });
      transition.ready.catch(() => {});
    } else {
      updateFn();
    }
  };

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

  const visibleExperiences = portfolioData.experiences.filter(
    (exp) => activeExpId === 'ALL' || exp.id === activeExpId
  );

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
    <div className="min-h-screen relative selection:bg-indigo-500/20 pb-24">
      {/* Tactile Magnetic Cursor Follower (Desktop fine pointer only) */}
      <CustomCursor />

      {/* Top Scroll Progress Indicator */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Centralized Polite Live Region */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Skip Link */}
      <a href="#main-heading" className="skip-link visually-hidden">
        Lewati ke konten utama
      </a>

      {/* =================================================================
          MINIMALIST EDITORIAL TOP BAR
         ================================================================= */}
      <header className="sticky top-0 z-40 backdrop-blur-md border-b theme-border bg-[var(--bg-canvas)]/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#profil"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('profil');
            }}
            data-cursor="Beranda"
            className="kinetic-trigger inline-flex items-center gap-2.5 font-display font-bold text-sm sm:text-base tracking-tight"
          >
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--brand-accent)' }}
              aria-hidden="true"
            />
            <KineticText text="Firas Maulana Lasidi" />
          </a>

          <div className="hidden md:flex items-center gap-2 text-xs font-mono theme-text-muted">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--brand-emerald)' }}
              aria-hidden="true"
            />
            <span>Garut / Bandung, ID — Embedded Systems &amp; Renewable Energy R&amp;D</span>
          </div>

          <div className="flex items-center gap-2 no-print">
            <ThemeToggle />
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={() => window.print()}
                data-cursor="Cetak"
                className="kinetic-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold theme-surface hover:opacity-90 transition-opacity"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <KineticText text="Cetak CV" className="hidden sm:inline-flex" />
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Main Content Landmark */}
      <main>
        {/* =================================================================
            HERO SECTION WITH INTERACTIVE PIXEL TRAIL CANVAS & 3D CARD DECK
           ================================================================= */}
        <section
          id="profil"
          className="relative overflow-x-clip border-b theme-border pt-12 pb-16 sm:pt-20 sm:pb-24"
        >
          {/* Eduard Bodak inspired subtle interactive pixel trail canvas */}
          <PixelTrailCanvas />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left: Bold Kinetic Editorial Typography */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border theme-surface text-xs font-mono shadow-sm">
                  <span style={{ color: 'var(--brand-accent)' }} className="font-semibold">
                    S.T., M.T.
                  </span>
                  <span className="opacity-30">/</span>
                  <span>Embedded Systems &amp; IoT R&amp;D</span>
                  <span className="opacity-30">/</span>
                  <span style={{ color: 'var(--brand-emerald)' }} className="font-semibold">
                    Energi Terbarukan
                  </span>
                </div>

                {/* Masked Line-by-Line Reveal Display Heading */}
                <h1
                  id="main-heading"
                  tabIndex={-1}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.08] outline-none"
                >
                  <span className="hero-mask">
                    <span className="hero-line-reveal" style={{ animationDelay: '40ms' }}>
                      Firas Maulana Lasidi,
                    </span>
                  </span>
                  <span className="hero-mask">
                    <span
                      className="hero-line-reveal"
                      style={{ animationDelay: '150ms', color: 'var(--brand-accent)' }}
                    >
                      Embedded &amp; Energy R&amp;D.
                    </span>
                  </span>
                </h1>

                <p className="text-sm sm:text-base leading-relaxed theme-text-secondary prose-measure">
                  {portfolioData.summary}
                </p>

                {/* Magnetic Interactive CTA & Quick Copy Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Magnetic strength={0.22}>
                    <a
                      href={`mailto:${portfolioData.contact.email}`}
                      data-cursor="Kirim Email"
                      className="kinetic-trigger interactive-pill inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-xs sm:text-sm text-white shadow-md transition-transform active:scale-95"
                      style={{ backgroundColor: 'var(--brand-accent)' }}
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <KineticText text="Hubungi Saya" />
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.16}>
                    <button
                      type="button"
                      onClick={() => handleCopy(portfolioData.contact.email, 'Email')}
                      data-cursor={copiedField === 'Email' ? 'Tersalin ✓' : 'Salin Email'}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs sm:text-sm font-medium theme-surface hover:opacity-90 transition-opacity"
                    >
                      {copiedField === 'Email' ? (
                        <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      )}
                      <span className="font-mono text-xs">
                        {copiedField === 'Email' ? 'Email Tersalin!' : portfolioData.contact.email}
                      </span>
                    </button>
                  </Magnetic>

                  <Magnetic strength={0.16}>
                    <button
                      type="button"
                      onClick={() => handleCopy(portfolioData.contact.phone, 'Nomor Telepon')}
                      data-cursor={copiedField === 'Nomor Telepon' ? 'Tersalin ✓' : 'Salin HP'}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs sm:text-sm font-medium theme-surface hover:opacity-90 transition-opacity"
                    >
                      {copiedField === 'Nomor Telepon' ? (
                        <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Phone className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      )}
                      <span className="font-mono text-xs">
                        {copiedField === 'Nomor Telepon' ? 'Tersalin!' : portfolioData.contact.phone}
                      </span>
                    </button>
                  </Magnetic>

                  <Magnetic strength={0.16}>
                    <a
                      href={portfolioData.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="LinkedIn ↗"
                      className="kinetic-trigger interactive-pill inline-flex items-center gap-1.5 px-4 py-3 rounded-full border text-xs sm:text-sm font-medium theme-surface hover:opacity-90 transition-opacity"
                    >
                      <Linkedin className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
                      <KineticText text="LinkedIn" />
                      <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                    </a>
                  </Magnetic>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono theme-text-muted pt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                  <span>{portfolioData.contact.location}</span>
                </div>
              </div>

              {/* Right: Interactive 3D Tactile Stacked Deck */}
              <div className="lg:col-span-5">
                <InteractiveHeroDeck
                  projects={portfolioData.featuredProjects}
                  onInspect={openProjectModal}
                />
              </div>
            </div>

            {/* Key Impact Metrics Strip */}
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4" role="list">
              {portfolioData.stats.map((stat, idx) => (
                <li key={stat.label}>
                  <Reveal delayMs={idx * 70}>
                    <TiltCard
                      maxTilt={3.5}
                      className="rounded-2xl p-5 flex flex-col justify-between gap-1.5 h-full"
                    >
                      <span
                        className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight relative z-10"
                        style={{ color: 'var(--brand-accent)' }}
                      >
                        {stat.value}
                      </span>
                      <div className="relative z-10">
                        <div className="font-semibold text-sm">{stat.label}</div>
                        <div className="text-xs theme-text-secondary mt-0.5">{stat.sublabel}</div>
                      </div>
                    </TiltCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =================================================================
            INTERACTIVE MARQUEE TICKER (With Pause/Play Control for Accessibility)
           ================================================================= */}
        <div
          className="marquee-wrapper border-b theme-border py-3.5 overflow-hidden relative theme-elevated no-print"
          data-paused={isMarqueePaused ? 'true' : 'false'}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-widest theme-text-muted">
              Kompetensi Utama &amp; Sistem Teruji
            </span>
            <button
              type="button"
              onClick={() => setIsMarqueePaused((p) => !p)}
              aria-pressed={isMarqueePaused}
              aria-label={isMarqueePaused ? 'Lanjutkan animasi teks berjalan' : 'Jeda animasi teks berjalan'}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border theme-surface text-[10px] font-mono theme-text-secondary hover:opacity-85"
            >
              {isMarqueePaused ? (
                <>
                  <Play className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Putar</span>
                </>
              ) : (
                <>
                  <Pause className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Jeda</span>
                </>
              )}
            </button>
          </div>

          <div className="marquee-track items-center" aria-label="Daftar keahlian utama">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                aria-hidden={i >= marqueeItems.length ? 'true' : undefined}
                className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border theme-surface text-xs font-mono font-medium whitespace-nowrap"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: i % 2 === 0 ? 'var(--brand-accent)' : 'var(--brand-emerald)' }}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* =================================================================
            CONTENT SECTIONS CONTAINER
           ================================================================= */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-24">
          {/* =================================================================
              SECTION 01: PROFESSIONAL WORK EXPERIENCE & PHOTO TEMPLATES
             ================================================================= */}
          <section id="pengalaman" className="deferred-section space-y-10">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b pb-5 theme-border">
                <div className="space-y-1.5">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-widest block"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    01 — Pengalaman Kerja
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Rekam Jejak Profesional &amp; Dokumentasi
                  </h2>
                </div>

                {/* Interactive Experience Filter Pills */}
                <div className="flex flex-wrap gap-1.5 no-print" role="group" aria-label="Filter pengalaman kerja">
                  <button
                    type="button"
                    aria-pressed={activeExpId === 'ALL'}
                    onClick={() =>
                      runScopedTransition(expScopeRef.current, () => setActiveExpId('ALL'))
                    }
                    className={`kinetic-trigger px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      activeExpId === 'ALL' ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
                    }`}
                    style={
                      activeExpId === 'ALL'
                        ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                        : undefined
                    }
                  >
                    <KineticText text={`Semua (${portfolioData.experiences.length})`} />
                  </button>
                  {portfolioData.experiences.map((exp) => {
                    const isSelected = activeExpId === exp.id;
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          runScopedTransition(expScopeRef.current, () => setActiveExpId(exp.id))
                        }
                        className={`kinetic-trigger px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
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
            </Reveal>

            <div ref={expScopeRef} className="space-y-10">
              {visibleExperiences.map((exp, expIdx) => (
                <Reveal key={exp.id} delayMs={expIdx * 60}>
                  <article className="rounded-3xl border theme-surface p-6 sm:p-9 space-y-7 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-5 theme-border">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                          {exp.company}
                        </h3>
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

                    {/* Interactive Hover Rows for Each Engineering Responsibility */}
                    <ul className="divide-y theme-border" role="list">
                      {exp.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-5 first:pt-1 last:pb-1 group transition-colors"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
                            <div className="lg:col-span-4 flex items-baseline gap-3">
                              <span
                                className="font-mono text-xs font-semibold shrink-0"
                                style={{ color: 'var(--brand-accent)' }}
                              >
                                0{idx + 1}
                              </span>
                              {item.title && (
                                <h4 className="font-bold text-sm sm:text-base group-hover:translate-x-1 transition-transform duration-300">
                                  {item.title}
                                </h4>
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

                    {/* Activity Photo Templates Gallery */}
                    <ActivityPhotoGallery
                      photos={exp.activityPhotos}
                      sectionLabel={exp.company}
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* =================================================================
              SECTION 02: FEATURED R&D SYSTEMS (3D TACTILE CARDS)
             ================================================================= */}
          <section id="proyek" className="deferred-section space-y-10">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-5 theme-border">
                <div className="space-y-1.5">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-widest block"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    02 — Produk R&amp;D &amp; Inovasi
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Sistem Tertanam &amp; Riset Energi Terbarukan
                  </h2>
                </div>
                <p className="text-xs sm:text-sm theme-text-secondary max-w-sm">
                  Gerakkan kursor pada kartu untuk efek kemiringan 3D interaktif dan klik untuk membedah spesifikasi lengkap.
                </p>
              </div>
            </Reveal>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
              {portfolioData.featuredProjects.map((project, idx) => (
                <li key={project.id}>
                  <Reveal delayMs={idx * 80} className="h-full">
                    <TiltCard
                      maxTilt={4.5}
                      cursorLabel="Bedah →"
                      onClick={() => openProjectModal(project)}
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

                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                          {project.title}
                        </h3>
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
                          <span className="text-xs theme-text-muted truncate">
                            {project.impact}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openProjectModal(project);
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
          </section>

          {/* =================================================================
              SECTION 03: EDUCATION
             ================================================================= */}
          <section id="pendidikan" className="deferred-section space-y-10">
            <Reveal>
              <div className="border-b pb-5 theme-border space-y-1.5">
                <span
                  className="font-mono text-xs font-semibold uppercase tracking-widest block"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  03 — Pendidikan
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Latar Belakang Akademik
                </h2>
              </div>
            </Reveal>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
              {portfolioData.education.map((edu, idx) => (
                <li key={edu.id}>
                  <Reveal delayMs={idx * 80} className="h-full">
                    <TiltCard maxTilt={3.5} className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 h-full">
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
                              IPK {edu.gpa}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-lg font-bold">{edu.institution}</h3>
                          <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--brand-accent)' }}>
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
                            <p className="text-xs font-mono theme-text-muted mt-1">{edu.yudisium}</p>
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

          {/* =================================================================
              SECTION 04: SCIENTIFIC PUBLICATIONS & LAB ORGANIZATIONS
             ================================================================= */}
          <section id="publikasi" className="deferred-section space-y-12">
            <Reveal>
              <div className="border-b pb-5 theme-border space-y-1.5">
                <span
                  className="font-mono text-xs font-semibold uppercase tracking-widest block"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  04 — Publikasi &amp; Organisasi
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Publikasi Jurnal Ilmiah &amp; Laboratorium
                </h2>
              </div>
            </Reveal>

            {/* Publications */}
            <div className="space-y-5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
                <span>Publikasi Jurnal Ilmiah</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.publications.map((pub, idx) => (
                  <li key={pub.id}>
                    <Reveal delayMs={idx * 80} className="h-full">
                      <TiltCard maxTilt={3.5} className="rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between h-full">
                        <div className="space-y-2.5 relative z-10">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-xs font-semibold px-3 py-0.5 rounded-full border theme-elevated"
                              style={{ color: 'var(--brand-accent)' }}
                            >
                              {pub.role}
                            </span>
                            {pub.date && (
                              <span className="font-mono text-xs theme-text-muted">{pub.date}</span>
                            )}
                          </div>
                          <h4 className="font-bold text-base sm:text-lg leading-snug">
                            “{pub.title}”
                          </h4>
                          <p className="text-xs sm:text-sm font-medium theme-text-secondary">
                            {pub.venue}
                          </p>
                          {pub.note && (
                            <p
                              className="text-xs font-semibold pt-1"
                              style={{ color: 'var(--brand-emerald)' }}
                            >
                              {pub.note}
                            </p>
                          )}
                        </div>
                        <ul className="flex flex-wrap gap-1.5 pt-3 border-t theme-border relative z-10" role="list">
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
            </div>

            {/* Lab & Research Organizations */}
            <div className="space-y-5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Wrench className="w-5 h-5" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>Laboratorium &amp; Kelompok Riset</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.organizations.map((org, idx) => (
                  <li key={org.id}>
                    <Reveal delayMs={idx * 80} className="h-full">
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
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* =================================================================
              SECTION 05: INTERACTIVE SKILLS MATRIX
             ================================================================= */}
          <section id="keahlian" className="deferred-section space-y-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b pb-5 theme-border">
                <div className="space-y-1.5">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-widest block"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    05 — Matriks Keahlian
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Kompetensi Teknis &amp; Manajerial
                  </h2>
                </div>

                <search className="w-full md:w-72">
                  <label htmlFor="skill-search" className="visually-hidden">
                    Cari keahlian atau komponen perangkat keras
                  </label>
                  <input
                    id="skill-search"
                    type="search"
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    placeholder="Cari: MPPT, ESP32-S3, PID, PCB..."
                    className="w-full px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-mono placeholder:opacity-60"
                  />
                </search>
              </div>
            </Reveal>

            {/* Interactive Category Pills */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori keahlian">
              <button
                type="button"
                aria-pressed={selectedSkillCategory === 'ALL'}
                onClick={() =>
                  runScopedTransition(skillsScopeRef.current, () =>
                    setSelectedSkillCategory('ALL')
                  )
                }
                className={`kinetic-trigger px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedSkillCategory === 'ALL'
                    ? 'text-white shadow-sm'
                    : 'theme-surface theme-text-secondary'
                }`}
                style={
                  selectedSkillCategory === 'ALL'
                    ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                    : undefined
                }
              >
                <KineticText text={`Semua (${portfolioData.skillCategories.length})`} />
              </button>
              {portfolioData.skillCategories.map((cat) => {
                const isSelected = selectedSkillCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      runScopedTransition(skillsScopeRef.current, () =>
                        setSelectedSkillCategory(cat.id)
                      )
                    }
                    className={`kinetic-trigger px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      isSelected
                        ? 'text-white shadow-sm'
                        : 'theme-surface theme-text-secondary'
                    }`}
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                        : undefined
                    }
                  >
                    <KineticText text={cat.category} />
                  </button>
                );
              })}
            </div>

            <div ref={skillsScopeRef}>
              {filteredSkillCategories.length === 0 ? (
                <div className="p-10 rounded-3xl border theme-surface text-center space-y-2">
                  <p className="text-sm theme-text-secondary">
                    Tidak ditemukan keahlian yang cocok dengan kata kunci &ldquo;{skillQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSkillQuery('');
                      setSelectedSkillCategory('ALL');
                    }}
                    className="text-xs font-semibold underline"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    Reset filter pencarian
                  </button>
                </div>
              ) : (
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
                  {filteredSkillCategories.map((cat) => (
                    <li key={cat.id}>
                      <TiltCard
                        maxTilt={3}
                        className="rounded-3xl p-6 space-y-4 flex flex-col justify-between h-full"
                      >
                        <div className="space-y-1.5 relative z-10">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-[11px] font-semibold"
                              style={{ color: 'var(--brand-accent)' }}
                            >
                              {cat.code}
                            </span>
                            <span className="font-mono text-[11px] theme-text-muted">
                              {cat.skills.length} item
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold">{cat.category}</h3>
                          <p className="text-xs theme-text-secondary leading-relaxed">
                            {cat.description}
                          </p>
                        </div>

                        <ul className="flex flex-wrap gap-1.5 pt-2 relative z-10" role="list">
                          {cat.skills.map((skill) => (
                            <li
                              key={skill}
                              className="px-2.5 py-1 rounded-lg border theme-elevated font-mono text-[11px]"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </TiltCard>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* =================================================================
          FLOATING DYNAMIC MINIMAP NAVIGATION (Eduard Bodak style)
         ================================================================= */}
      <FloatingMinimap sections={navSections} onNavigate={scrollToSection} />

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
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border theme-elevated">
                    {selectedProject.codeName}
                  </span>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--brand-emerald)' }}
                  >
                    {selectedProject.badge}
                  </span>
                </div>
                <h2 id="modal-project-title" className="text-xl sm:text-2xl font-extrabold">
                  {selectedProject.title}
                </h2>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Tutup dialog spesifikasi"
                  className="p-2 rounded-full border theme-elevated hover:opacity-80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="space-y-5">
              <p className="text-sm sm:text-base theme-text-secondary leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="space-y-2">
                <h3
                  className="font-mono text-xs uppercase tracking-wider font-bold"
                  style={{ color: 'var(--brand-accent)' }}
                >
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

              <div className="space-y-2">
                <h3
                  className="font-mono text-xs uppercase tracking-wider font-bold"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  Spesifikasi Perangkat Keras &amp; Modul
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.hardwareSpecs.map((spec) => (
                    <div key={spec.label} className="p-3.5 rounded-2xl border theme-elevated">
                      <dt className="font-mono text-[10px] uppercase theme-text-muted">
                        {spec.label}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm font-semibold mt-0.5">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-4 rounded-2xl border theme-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: 'var(--brand-emerald)' }}
                >
                  OUTPUT &amp; VALIDASI:
                </span>
                <span className="text-xs sm:text-sm font-semibold">{selectedProject.impact}</span>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t theme-border">
              <form method="dialog">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  Tutup Spesifikasi
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>

      {/* =================================================================
          EDITORIAL FOOTER WITH BIG INTERACTIVE CONTACT CTA
         ================================================================= */}
      <footer className="border-t theme-border theme-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span
                className="font-mono text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--brand-accent)' }}
              >
                Mari Berkolaborasi
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Tertarik berdiskusi tentang Embedded Systems, IoT, atau Energi Terbarukan?
              </h2>
            </div>

            <Magnetic strength={0.25}>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                data-cursor="Mulai Diskusi"
                className="kinetic-trigger interactive-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white shadow-lg"
                style={{ backgroundColor: 'var(--brand-accent)' }}
              >
                <KineticText text={portfolioData.contact.email} />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <div className="pt-8 border-t theme-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs theme-text-muted">
            <p>
              © {new Date().getFullYear()} {portfolioData.name} — Magister Teknik Elektro
            </p>
            <div className="flex flex-wrap items-center gap-4 font-mono">
              <a href={`tel:${portfolioData.contact.phone}`} className="hover:underline">
                {portfolioData.contact.phone}
              </a>
              <span>·</span>
              <a
                href={portfolioData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <span>·</span>
              <span>{portfolioData.contact.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
