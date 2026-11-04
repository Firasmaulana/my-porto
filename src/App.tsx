import React, { useState, useRef } from 'react';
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
  Cpu,
  Zap,
  ShieldCheck,
  Sliders,
  Briefcase,
  GraduationCap,
  BookOpen,
  Layers,
  Award,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { portfolioData, ProjectDetail } from './data/portfolio';
import { ThemeToggle } from './components/ThemeToggle';
import { ActivityPhotoGallery } from './components/ActivityPhotoGallery';

type DomainKey = 'embedded' | 'renewable' | 'control';

interface DomainHighlight {
  key: DomainKey;
  label: string;
  badge: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string }[];
  coreTech: string[];
}

const domainHighlights: Record<DomainKey, DomainHighlight> = {
  embedded: {
    key: 'embedded',
    label: 'Embedded & IoT R&D',
    badge: 'Tersertifikasi KLH RI (Agustus 2025)',
    headline: 'Arsitektur ESP32-S3, FreeRTOS & Instrumen Kualitas Udara Presisi Tinggi',
    summary:
      'Merancang, mengembangkan, dan menguji perangkat keras elektronika (PCB EasyEDA) serta firmware C++17 & LVGL v8 GUI untuk instrumen HVAS (DFR25-A0), AirScanner Pro, dan Portable AQMS.',
    metrics: [
      { label: 'Mikrokontroler Utama', value: 'ESP32-S3 (PSRAM)' },
      { label: 'Regulasi & Uji', value: 'Lulus Konektivitas KLH RI' },
      { label: 'Akuisisi Analog', value: 'ADC 16-bit (ADS1115)' },
      { label: 'Rilis Firmware', value: 'Encrypted Wi-Fi/BLE OTA' },
    ],
    coreTech: ['ESP32-S3', 'C++17', 'FreeRTOS', 'LVGL v8', 'EasyEDA PCB', 'MQTT', 'Omron D6F'],
  },
  renewable: {
    key: 'renewable',
    label: 'Energi Terbarukan (PV)',
    badge: 'Spesialisasi Magister (S2) & Emitor Vol. 26 No. 2',
    headline: 'Optimasi Cerdas MPPT Sistem Fotovoltaik & Simulasi Sistem Energi Surya',
    summary:
      'Menggabungkan eksplorasi Bayesian Optimization (BO) dan Deep Reinforcement Learning (DRL) untuk pelacakan titik daya maksimum (MPPT) sistem PV pada kondisi bayangan parsial dan iradiasi dinamis.',
    metrics: [
      { label: 'Spesialisasi S2', value: 'Energi Terbarukan (IPK 3.60)' },
      { label: 'Algoritma MPPT', value: 'Hybrid BO + Deep RL' },
      { label: 'Simulasi & Desain', value: 'PVSyst & Arus Kuat/Lemah' },
      { label: 'Monitoring Daya', value: 'INA219 / INA226 & MAX17048' },
    ],
    coreTech: ['MPPT Fotovoltaik', 'PVSyst', 'Bayesian Optimization', 'Deep RL', 'INA226', 'AXP2101'],
  },
  control: {
    key: 'control',
    label: 'Sistem Kendali & AI',
    badge: 'Jurnal Serambi Engineering (Akurasi 96,67%)',
    headline: 'Kendali Aliran Closed-Loop PID, Model Predictive Control & Computer Vision',
    summary:
      'Penerapan kendali sistem dinamis (PID & Explicit MPC) pada instrumen pompa udara presisi, pemrograman otomasi PLC industri, serta implementasi Computer Vision (pengenalan wajah & pelat nomor).',
    metrics: [
      { label: 'Kendali Aliran', value: 'Closed-Loop PID Algorithm' },
      { label: 'Kendali Lanjut', value: 'MPC / Explicit MPC' },
      { label: 'Otomasi Industri', value: 'PLC (CX-Programmer)' },
      { label: 'Akurasi Visi Komputer', value: '96,67% (29/30 Data Uji)' },
    ],
    coreTech: ['PID Control', 'Explicit MPC', 'Computer Vision', 'Machine Learning', 'PLC Omron', 'SOLIDWORKS'],
  },
};

export const App: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<DomainKey>('embedded');
  const [activeExpId, setActiveExpId] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('ALL');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const domainScopeRef = useRef<HTMLDivElement>(null);
  const skillsScopeRef = useRef<HTMLDivElement>(null);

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

  // Helper to run element-scoped view transitions when supported (scoped-component-transitions guide)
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

  const handleDomainSelect = (key: DomainKey) => {
    runScopedTransition(domainScopeRef.current, () => {
      setActiveDomain(key);
    });
  };

  const handleSkillCategorySelect = (catId: string) => {
    runScopedTransition(skillsScopeRef.current, () => {
      setSelectedSkillCategory(catId);
    });
  };

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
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

  const currentDomain = domainHighlights[activeDomain];

  return (
    <div className="min-h-screen ambient-hero-bg selection:bg-sky-500/20">
      {/* Decorative Scroll Progress Bar */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Centralized Polite Live Region */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a href="#main-heading" className="skip-link visually-hidden">
        Lewati ke konten utama
      </a>

      {/* Sticky Glassmorphism Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md border-b theme-surface/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#profil"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center border theme-elevated transition-transform group-hover:scale-105"
              style={{ borderColor: 'color-mix(in oklab, var(--brand-primary) 40%, transparent)' }}
            >
              <Cpu className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
            </div>
            <span className="font-bold text-sm tracking-tight">
              Firas Maulana Lasidi, S.T., M.T.
            </span>
          </a>

          <nav aria-label="Utama" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm font-medium theme-text-secondary">
              <li>
                <a href="#profil" className="hover:underline py-1">
                  Profil
                </a>
              </li>
              <li>
                <a href="#pengalaman" className="hover:underline py-1">
                  Pengalaman &amp; Foto
                </a>
              </li>
              <li>
                <a href="#proyek" className="hover:underline py-1">
                  Produk R&amp;D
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium theme-surface hover:opacity-85 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cetak CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Landmark */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
        {/* =================================================================
            HERO & INTERACTIVE DOMAIN EXPLORER SECTION
           ================================================================= */}
        <section id="profil" className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Executive Introduction */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border theme-surface text-xs font-medium shadow-sm">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--brand-emerald)' }}
                  aria-hidden="true"
                />
                <span>Embedded Systems &amp; IoT R&amp;D</span>
                <span className="opacity-30">•</span>
                <span style={{ color: 'var(--brand-primary)' }}>Spesialisasi Energi Terbarukan</span>
              </div>

              <div className="space-y-2.5">
                <h1
                  id="main-heading"
                  tabIndex={-1}
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight outline-none"
                >
                  {portfolioData.name}
                </h1>
                <p className="text-base sm:text-lg font-medium" style={{ color: 'var(--brand-primary)' }}>
                  {portfolioData.titles[0]} &nbsp;·&nbsp; {portfolioData.titles[1]}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed theme-text-secondary prose-measure">
                {portfolioData.summary}
              </p>

              {/* Interactive Contact Bar */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-white shadow-sm transition-transform active:scale-95"
                  style={{ backgroundColor: 'var(--brand-primary-light)' }}
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(portfolioData.contact.email, 'Email')}
                  className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium theme-surface hover:opacity-85 transition-opacity"
                >
                  {copiedField === 'Email' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'Email' ? 'Email Tersalin!' : portfolioData.contact.email}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(portfolioData.contact.phone, 'Nomor Telepon')}
                  className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium theme-surface hover:opacity-85 transition-opacity"
                >
                  {copiedField === 'Nomor Telepon' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Phone className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'Nomor Telepon' ? 'Tersalin!' : portfolioData.contact.phone}</span>
                </button>

                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-pill inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium theme-surface hover:opacity-85 transition-opacity"
                >
                  <Linkedin className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs theme-text-muted">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>{portfolioData.contact.location}</span>
              </div>
            </div>

            {/* Right Column: Interactive Domain Competence Switcher */}
            <aside
              aria-label="Eksplorasi Fokus Keahlian"
              onMouseMove={handleSpotlightMove}
              className="lg:col-span-5 interactive-card rounded-2xl p-5 sm:p-6 shadow-md space-y-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Eksplorasi Fokus Kompetensi</span>
                </span>
                <span className="text-[11px] theme-text-muted">Pilih tab</span>
              </div>

              {/* Interactive Tab Buttons */}
              <div
                className="grid grid-cols-3 gap-1.5 p-1 rounded-xl theme-elevated border"
                role="tablist"
                aria-label="Pilih domain keahlian"
              >
                {(['embedded', 'renewable', 'control'] as DomainKey[]).map((key) => {
                  const item = domainHighlights[key];
                  const isActive = activeDomain === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleDomainSelect(key)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all text-center truncate ${
                        isActive ? 'theme-surface shadow-sm' : 'theme-text-secondary hover:opacity-85'
                      }`}
                      style={isActive ? { color: 'var(--brand-primary)' } : undefined}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Scoped Transition Container for Active Domain Content */}
              <div ref={domainScopeRef} role="tabpanel" className="tab-panel-enter space-y-4 relative z-10">
                <div className="space-y-1.5">
                  <span
                    className="inline-block text-xs font-mono font-medium"
                    style={{ color: 'var(--brand-emerald)' }}
                  >
                    {currentDomain.badge}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold leading-snug">
                    {currentDomain.headline}
                  </h2>
                  <p className="text-xs sm:text-sm theme-text-secondary leading-relaxed">
                    {currentDomain.summary}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-2.5">
                  {currentDomain.metrics.map((m) => (
                    <div key={m.label} className="p-2.5 rounded-xl border theme-elevated">
                      <dt className="text-[11px] theme-text-muted">{m.label}</dt>
                      <dd className="text-xs font-semibold mt-0.5">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="flex flex-wrap gap-1.5 pt-1" role="list">
                  {currentDomain.coreTech.map((t) => (
                    <li
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md border theme-surface"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Interactive Stat Metric Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" role="list">
            {portfolioData.stats.map((stat) => (
              <li
                key={stat.label}
                onMouseMove={handleSpotlightMove}
                className="interactive-card p-5 rounded-xl flex flex-col justify-between gap-1.5"
              >
                <span
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight relative z-10"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  {stat.value}
                </span>
                <div className="relative z-10">
                  <div className="font-semibold text-sm">{stat.label}</div>
                  <div className="text-xs theme-text-secondary mt-0.5">{stat.sublabel}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* =================================================================
            PROFESSIONAL WORK EXPERIENCE SECTION (WITH FILTER & PHOTO GALLERY)
           ================================================================= */}
        <section id="pengalaman" className="deferred-section space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-4 theme-border">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Rekam Jejak Karir &amp; Dokumentasi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Pengalaman Kerja Profesional</h2>
            </div>

            {/* Interactive Experience Switcher Pills */}
            <div className="flex flex-wrap gap-1.5 no-print" role="group" aria-label="Filter perusahaan">
              <button
                type="button"
                aria-pressed={activeExpId === 'ALL'}
                onClick={() => setActiveExpId('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  activeExpId === 'ALL' ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
                }`}
                style={
                  activeExpId === 'ALL'
                    ? { backgroundColor: 'var(--brand-primary-light)', borderColor: 'var(--brand-primary)' }
                    : undefined
                }
              >
                Semua ({portfolioData.experiences.length})
              </button>
              {portfolioData.experiences.map((exp) => {
                const isSelected = activeExpId === exp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveExpId(exp.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      isSelected ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
                    }`}
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--brand-primary-light)', borderColor: 'var(--brand-primary)' }
                        : undefined
                    }
                  >
                    {exp.company}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            {visibleExperiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border theme-surface p-6 sm:p-8 space-y-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4 theme-border">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold">{exp.company}</h3>
                    <p className="text-sm sm:text-base font-semibold mt-0.5" style={{ color: 'var(--brand-primary)' }}>
                      {exp.role}
                    </p>
                  </div>
                  <span className="inline-flex items-center self-start sm:self-center font-mono text-xs font-medium px-3 py-1 rounded-lg border theme-elevated">
                    {exp.period}
                  </span>
                </div>

                {/* Timeline Highlights with Left Accent Border */}
                <ul className="space-y-5 border-l-2 pl-5 ml-1" style={{ borderColor: 'var(--border-accent)' }} role="list">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="space-y-1.5 relative">
                      <span
                        className="w-2.5 h-2.5 rounded-full absolute -left-[26px] top-1.5 border-2"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--brand-primary)',
                        }}
                        aria-hidden="true"
                      />
                      {item.title && (
                        <h4 className="font-bold text-sm sm:text-base">{item.title}</h4>
                      )}
                      <p className="text-sm sm:text-base theme-text-secondary leading-relaxed prose-measure">
                        {item.description}
                      </p>
                      {item.tags && (
                        <ul className="flex flex-wrap gap-1.5 pt-1" role="list">
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              className="font-mono text-[11px] px-2.5 py-0.5 rounded-md border theme-elevated"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Interactive Activity Photo Gallery with Lightbox & Instant Upload */}
                <ActivityPhotoGallery
                  photos={exp.activityPhotos}
                  sectionLabel={exp.company}
                />
              </article>
            ))}
          </div>
        </section>

        {/* =================================================================
            FEATURED R&D SYSTEMS & ENGINEERING PROJECTS
           ================================================================= */}
        <section id="proyek" className="deferred-section space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4 theme-border">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Sliders className="w-4 h-4" aria-hidden="true" />
                <span>Inovasi Perangkat Keras &amp; Sistem Cerdas</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Produk R&amp;D Komersial &amp; Riset Unggulan
              </h2>
            </div>
            <p className="text-xs sm:text-sm theme-text-secondary max-w-md">
              Klik pada kartu atau tombol spesifikasi untuk membedah arsitektur sistem secara lengkap.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
            {portfolioData.featuredProjects.map((project) => (
              <li
                key={project.id}
                onMouseMove={handleSpotlightMove}
                className="interactive-card rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-md border theme-elevated">
                      {project.codeName}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: 'var(--brand-emerald)',
                        borderColor: 'color-mix(in oklab, var(--brand-emerald) 35%, transparent)',
                      }}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm theme-text-secondary leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Compact Hardware Specs Preview */}
                  <dl className="grid grid-cols-2 gap-2.5 pt-1">
                    {project.hardwareSpecs.map((spec) => (
                      <div key={spec.label} className="p-2.5 rounded-xl theme-elevated border">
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

                <div className="space-y-4 pt-3 border-t theme-border relative z-10">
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
                    <span className="text-xs theme-text-secondary truncate">
                      {project.impact}
                    </span>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      aria-label={`Bedah arsitektur ${project.title}`}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border theme-elevated hover:opacity-90 transition-all"
                      style={{ color: 'var(--brand-primary)' }}
                    >
                      <span>Bedah Arsitektur</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* =================================================================
            EDUCATION SECTION
           ================================================================= */}
        <section id="pendidikan" className="deferred-section space-y-8">
          <div className="border-b pb-4 theme-border">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Latar Belakang Akademik</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">Pendidikan</h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {portfolioData.education.map((edu) => (
              <li
                key={edu.id}
                onMouseMove={handleSpotlightMove}
                className="interactive-card rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-md border theme-elevated">
                      {edu.period}
                    </span>
                    {edu.gpa && (
                      <span
                        className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md"
                        style={{
                          backgroundColor: 'color-mix(in oklab, var(--brand-primary) 14%, transparent)',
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
                        className="text-xs font-semibold mt-1 inline-flex items-center gap-1"
                        style={{ color: 'var(--brand-emerald)' }}
                      >
                        <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{edu.specialization}</span>
                      </p>
                    )}
                    {edu.yudisium && (
                      <p className="text-xs font-mono theme-text-muted mt-1">{edu.yudisium}</p>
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
                        <span className="inline-block font-mono text-xs font-bold pt-0.5" style={{ color: 'var(--brand-amber)' }}>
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
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Karya Ilmiah &amp; Kepemimpinan Laboratorium</span>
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
                <span>Publikasi Jurnal Ilmiah</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.publications.map((pub) => (
                  <li
                    key={pub.id}
                    onMouseMove={handleSpotlightMove}
                    className="interactive-card rounded-2xl p-6 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5 relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md border theme-elevated"
                          style={{ color: 'var(--brand-primary)' }}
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
                      <p className="text-xs sm:text-sm font-medium theme-text-secondary">{pub.venue}</p>
                      {pub.note && (
                        <p
                          className="text-xs font-medium pt-1"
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
                          className="font-mono text-[11px] px-2 py-0.5 rounded border theme-elevated"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>

            {/* Organizations & Lab Experience */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Wrench className="w-5 h-5" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>Laboratorium &amp; Kelompok Riset</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
                {portfolioData.organizations.map((org) => (
                  <li
                    key={org.id}
                    className="rounded-2xl border theme-surface p-6 space-y-5 flex flex-col justify-between shadow-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-md theme-elevated border">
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
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Kompetensi Teknis &amp; Manajerial</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Matriks Keahlian (Skills)</h2>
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
                placeholder="Cari: MPPT, PVSyst, ESP32-S3, PID..."
                className="w-full px-3.5 py-2 rounded-lg border theme-surface text-xs sm:text-sm font-mono placeholder:opacity-60"
              />
            </search>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori keahlian">
            <button
              type="button"
              aria-pressed={selectedSkillCategory === 'ALL'}
              onClick={() => handleSkillCategorySelect('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                selectedSkillCategory === 'ALL' ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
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
                  onClick={() => handleSkillCategorySelect(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    isSelected ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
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

          {/* Scoped View Transition Container for Skills Grid */}
          <div ref={skillsScopeRef}>
            {filteredSkillCategories.length === 0 ? (
              <div className="p-8 rounded-2xl border theme-surface text-center space-y-2">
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
                    onMouseMove={handleSpotlightMove}
                    className="interactive-card rounded-2xl p-6 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5 relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold" style={{ color: 'var(--brand-primary)' }}>
                          {cat.code}
                        </span>
                        <span className="font-mono text-xs theme-text-muted">
                          {cat.skills.length} keahlian
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold">{cat.category}</h3>
                      <p className="text-xs theme-text-secondary leading-relaxed">{cat.description}</p>
                    </div>

                    <ul className="flex flex-wrap gap-1.5 pt-2 relative z-10" role="list">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill}
                          className="px-2.5 py-1 rounded-md border theme-elevated font-mono text-xs"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </div>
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
                      <dt className="font-mono text-[11px] uppercase theme-text-muted">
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
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white"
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
            <p className="text-xs theme-text-secondary">
              Embedded Systems &amp; IoT R&amp;D Engineer • Magister Teknik Elektro (Spesialisasi Energi Terbarukan)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs theme-text-secondary">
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
