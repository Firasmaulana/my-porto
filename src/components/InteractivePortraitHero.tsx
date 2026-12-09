import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  KineticText,
  Magnetic,
  PixelTrailCanvas,
  hasFinePointer,
  prefersReducedMotion,
} from './MotionPrimitives';
import { PageId } from '../pages/types';

type HeroPersona = 'embedded' | 'energy';

interface InteractivePortraitHeroProps {
  onNavigate: (page: PageId) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
  introReady: boolean;
}

export const InteractivePortraitHero: React.FC<InteractivePortraitHeroProps> = ({
  onNavigate,
  copiedField,
  onCopy,
  introReady,
}) => {
  const [activePersona, setActivePersona] = useState<HeroPersona>('embedded');
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const openPortraitLightbox = () => {
    setIsLightboxOpen(true);
    requestAnimationFrame(() => {
      if (lightboxRef.current && !lightboxRef.current.open) {
        lightboxRef.current.showModal();
      }
    });
  };

  const closePortraitLightbox = () => {
    if (lightboxRef.current && lightboxRef.current.open) {
      lightboxRef.current.close();
    }
  };

  // Smooth spring-lerped multi-layer cursor parallax loop (60/120fps GPU transforms)
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    let targetNx = 0;
    let targetNy = 0;
    let currentNx = 0;
    let currentNy = 0;
    let targetPixelX = 0;
    let targetPixelY = 0;
    let currentPixelX = 0;
    let currentPixelY = 0;
    let isHovered = false;
    let isVisible = true;
    let rafId = 0;

    const initCenter = () => {
      const rect = section.getBoundingClientRect();
      targetPixelX = rect.width / 2;
      targetPixelY = rect.height * 0.45;
      currentPixelX = targetPixelX;
      currentPixelY = targetPixelY;
    };
    initCenter();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(section);

    const onPointerMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = section.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
        isHovered = true;
        targetNx = (relX / rect.width - 0.5) * 2;
        targetNy = (relY / rect.height - 0.5) * 2;
        targetPixelX = relX;
        targetPixelY = relY;
      }
    };

    const onMouseLeave = () => {
      isHovered = false;
      targetNx = 0;
      targetNy = 0;
    };

    section.addEventListener('mousemove', onPointerMove, { passive: true });
    section.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', initCenter);

    const badgeDepths = [
      { x: 34, y: 24, r: 4 },
      { x: -28, y: 20, r: -3.5 },
      { x: 38, y: -22, r: 3.5 },
      { x: -32, y: -24, r: -4 },
    ];

    const tick = () => {
      if (isVisible) {
        const time = performance.now() * 0.0012;
        const idleX = isHovered ? 0 : Math.sin(time) * 0.14;
        const idleY = isHovered ? 0 : Math.cos(time * 0.8) * 0.1;

        currentNx += (targetNx + idleX - currentNx) * 0.085;
        currentNy += (targetNy + idleY - currentNy) * 0.085;
        currentPixelX += (targetPixelX - currentPixelX) * 0.1;
        currentPixelY += (targetPixelY - currentPixelY) * 0.1;

        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${(currentPixelX - 280).toFixed(1)}px, ${(currentPixelY - 280).toFixed(1)}px, 0)`;
        }

        if (backTextRef.current) {
          backTextRef.current.style.transform = `translate3d(${(-currentNx * 16).toFixed(1)}px, ${(-currentNy * 9).toFixed(1)}px, 0)`;
        }

        if (portraitRef.current) {
          const rx = (-currentNy * 6.5).toFixed(2);
          const ry = (currentNx * 7.5).toFixed(2);
          const tx = (currentNx * 24).toFixed(1);
          const ty = (currentNy * 14).toFixed(1);
          portraitRef.current.style.transform = `perspective(1100px) translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }

        if (ghostTextRef.current) {
          ghostTextRef.current.style.transform = `translate3d(${(-currentNx * 16).toFixed(1)}px, ${(-currentNy * 9).toFixed(1)}px, 0)`;
        }

        badgeRefs.current.forEach((el, idx) => {
          if (!el) return;
          const d = badgeDepths[idx % badgeDepths.length];
          const bx = (currentNx * d.x).toFixed(1);
          const by = (currentNy * d.y).toFixed(1);
          const br = (currentNx * d.r).toFixed(2);
          el.style.transform = `translate3d(${bx}px, ${by}px, 0) rotate(${br}deg)`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener('mousemove', onPointerMove);
      section.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', initCenter);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const isEmbedded = activePersona === 'embedded';

  const floatingBadges: {
    id: string;
    label: string;
    sublabel: string;
    page: PageId;
    positionClass: string;
    icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
  }[] = isEmbedded
    ? [
        {
          id: 'b-aqms',
          label: 'AQMS Tersertifikasi KLH',
          sublabel: 'Lulus Uji Resmi Agu 2025',
          page: 'proyek',
          positionClass: 'lg:top-[14%] lg:left-[1%]',
          icon: ShieldCheck,
        },
        {
          id: 'b-hvas',
          label: 'HVAS & Flow Recorder',
          sublabel: 'Custom PCB & Firmware C++17',
          page: 'pengalaman',
          positionClass: 'lg:bottom-[14%] lg:left-[3%]',
          icon: Cpu,
        },
        {
          id: 'b-rtos',
          label: 'FreeRTOS + LVGL GUI',
          sublabel: 'Closed-Loop PID & OTA',
          page: 'keahlian',
          positionClass: 'lg:top-[18%] lg:right-[1%]',
          icon: Sparkles,
        },
        {
          id: 'b-exp',
          label: '2 Tahun R&D Industri',
          sublabel: 'PT Artium Multikarya',
          page: 'pengalaman',
          positionClass: 'lg:bottom-[12%] lg:right-[3%]',
          icon: Zap,
        },
      ]
    : [
        {
          id: 'b-s2',
          label: 'Magister S2 (IPK 3.60)',
          sublabel: 'Energi Terbarukan — Tel-U',
          page: 'akademik',
          positionClass: 'lg:top-[14%] lg:left-[1%]',
          icon: GraduationCap,
        },
        {
          id: 'b-mppt',
          label: 'Hybrid BO-DRL MPPT',
          sublabel: 'Optimasi AI Sistem PV',
          page: 'proyek',
          positionClass: 'lg:bottom-[14%] lg:left-[3%]',
          icon: Zap,
        },
        {
          id: 'b-jurnal',
          label: 'Publikasi Jurnal Emitor',
          sublabel: 'Vol. 26 No. 2 (Juli 2026)',
          page: 'akademik',
          positionClass: 'lg:top-[18%] lg:right-[1%]',
          icon: Sparkles,
        },
        {
          id: 'b-pvsyst',
          label: 'Simulasi PVSyst & Daya',
          sublabel: 'Sistem Fotovoltaik Dinamis',
          page: 'keahlian',
          positionClass: 'lg:bottom-[12%] lg:right-[3%]',
          icon: ShieldCheck,
        },
      ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b theme-border pt-8 pb-14 sm:pt-10 sm:pb-20"
    >
      {/* Subtle Interactive Pixel Grid Trail */}
      <PixelTrailCanvas />

      {/* Dynamic Cursor-Following Warm Studio Halo Glow */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[560px] h-[560px] rounded-full blur-3xl opacity-35 transition-colors duration-700 will-change-transform no-print"
        style={{
          background: isEmbedded
            ? 'radial-gradient(circle, color-mix(in oklab, var(--brand-accent) 48%, transparent) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(236, 208, 111, 0.58) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Clean Editorial Masthead (Borderless, High-Contrast, Zero Cliché Pill/Status Dot) */}
        <div className="flex flex-col items-center gap-2 mb-5 sm:mb-7">
          <p className="font-display text-lg sm:text-2xl font-bold tracking-tight">
            Firas Maulana Lasidi, S.T., M.T.
          </p>
          <div className="flex items-center gap-3 text-xs sm:text-sm theme-text-secondary">
            <span>Embedded Systems &amp; IoT R&amp;D</span>
            <span
              className="w-6 h-[1.5px] inline-block"
              style={{ backgroundColor: isEmbedded ? 'var(--brand-accent)' : '#d99b26' }}
              aria-hidden="true"
            />
            <span>Magister Teknik Elektro</span>
          </div>
        </div>

        {/* =================================================================
            CENTERED TRANSPARENT CUTOUT PORTRAIT & DUAL TYPOGRAPHY STAGE
           ================================================================= */}
        <div className="relative w-full max-w-5xl min-h-[430px] sm:min-h-[520px] lg:min-h-[580px] flex items-center justify-center my-1">
          {/* Layer 1: Giant Interactive Split Display Titles (Behind Cutout) */}
          <h1
            id="page-heading"
            tabIndex={-1}
            className="relative z-10 w-full flex flex-col items-center justify-center gap-1 sm:gap-2 outline-none select-none"
          >
            <div
              ref={backTextRef}
              className="flex flex-col items-center gap-1 sm:gap-2 will-change-transform"
            >
              <span className="hero-mask">
                <button
                  type="button"
                  onMouseEnter={() => setActivePersona('embedded')}
                  onFocus={() => setActivePersona('embedded')}
                  onClick={() => setActivePersona('embedded')}
                  data-cursor="Embedded R&D"
                  className={`bazil-display-word cursor-pointer bg-transparent border-0 p-0 ${
                    introReady ? 'hero-line-reveal' : 'opacity-0'
                  } ${isEmbedded ? 'is-solid' : 'is-outlined'}`}
                  style={{ animationDelay: '60ms' }}
                >
                  Embedded Engineer
                </button>
              </span>

              <span className="hero-mask">
                <button
                  type="button"
                  onMouseEnter={() => setActivePersona('energy')}
                  onFocus={() => setActivePersona('energy')}
                  onClick={() => setActivePersona('energy')}
                  data-cursor="Energi Terbarukan"
                  className={`bazil-display-word cursor-pointer bg-transparent border-0 p-0 ${
                    introReady ? 'hero-line-reveal' : 'opacity-0'
                  } ${!isEmbedded ? 'is-solid' : 'is-outlined'}`}
                  style={{ animationDelay: '180ms' }}
                >
                  &amp; Energy Researcher
                </button>
              </span>
            </div>
          </h1>

          {/* Layer 2: Large Background-Free Transparent Cutout Portrait of Firas */}
          <div className="pointer-events-none absolute inset-0 flex items-end justify-center z-20">
            <div
              ref={portraitRef}
              className="pointer-events-auto relative group will-change-transform flex items-end justify-center"
            >
              <button
                type="button"
                onClick={openPortraitLightbox}
                aria-label="Perbesar foto potret Firas Maulana Lasidi"
                data-cursor="Perbesar Foto"
                className={`relative bg-transparent border-0 p-0 cursor-zoom-in focus-visible:outline-offset-4 rounded-2xl ${
                  introReady ? 'hero-portrait-enter' : 'opacity-0'
                }`}
              >
                <picture>
                  <source srcSet="/images/firas-portrait-cutout.webp" type="image/webp" />
                  <img
                    src="/images/firas-portrait-cutout.png"
                    alt="Potret Firas Maulana Lasidi, S.T., M.T."
                    width={767}
                    height={1200}
                    fetchPriority="high"
                    draggable={false}
                    className="bazil-cutout-portrait h-[400px] sm:h-[490px] lg:h-[560px] w-auto object-contain block select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </picture>

                {/* Subtle zoom affordance pill on hover/focus */}
                <span
                  aria-hidden="true"
                  className="no-print absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-surface/90 backdrop-blur-md text-[11px] font-mono font-semibold shadow-lg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                >
                  <Maximize2 className="w-3 h-3" style={{ color: 'var(--brand-accent)' }} />
                  <span>Perbesar Foto</span>
                </span>
              </button>
            </div>
          </div>

          {/* Layer 3: Subtle Hollow Ghost Outline Typography Weaving Across Portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            <div
              ref={ghostTextRef}
              className="flex flex-col items-center gap-1 sm:gap-2 will-change-transform"
            >
              <span className="bazil-ghost-overlay">Embedded Engineer</span>
              <span className="bazil-ghost-overlay">&amp; Energy Researcher</span>
            </div>
          </div>

          {/* Layer 4: Floating Cursor-Parallax Orbital Badges (Desktop) */}
          <div className="hidden lg:block pointer-events-none absolute inset-0 z-40">
            {floatingBadges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <button
                  key={badge.id}
                  ref={(el) => {
                    badgeRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onNavigate(badge.page)}
                  data-cursor="Buka →"
                  className={`pointer-events-auto absolute ${badge.positionClass} max-w-[235px] text-left p-3.5 rounded-2xl border theme-surface/95 backdrop-blur-md shadow-xl hover:scale-105 transition-shadow will-change-transform ${
                    introReady ? 'hero-badge-enter' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${260 + idx * 85}ms` }}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="w-8 h-8 rounded-xl border theme-elevated flex items-center justify-center shrink-0"
                      style={{ color: isEmbedded ? 'var(--brand-accent)' : '#b45309' }}
                    >
                      <Icon className="w-4 h-4" aria-hidden={true} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-snug">{badge.label}</div>
                      <div className="text-[11px] theme-text-secondary leading-snug mt-0.5">
                        {badge.sublabel}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Compact Mode Pills */}
        <div className="flex lg:hidden flex-wrap items-center justify-center gap-2 mt-4">
          <button
            type="button"
            onClick={() => setActivePersona('embedded')}
            aria-pressed={isEmbedded}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isEmbedded ? 'text-white' : 'theme-surface theme-text-secondary'
            }`}
            style={
              isEmbedded
                ? { backgroundColor: 'var(--brand-accent)', borderColor: 'var(--brand-accent)' }
                : undefined
            }
          >
            Mode: Embedded R&amp;D
          </button>
          <button
            type="button"
            onClick={() => setActivePersona('energy')}
            aria-pressed={!isEmbedded}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              !isEmbedded ? 'text-slate-950' : 'theme-surface theme-text-secondary'
            }`}
            style={
              !isEmbedded
                ? { backgroundColor: '#ecd06f', borderColor: '#d9a726' }
                : undefined
            }
          >
            Mode: Energi Terbarukan
          </button>
        </div>

        {/* Subtitle & Tagline */}
        <p className="mt-5 text-sm sm:text-base theme-text-secondary max-w-2xl leading-relaxed">
          {isEmbedded
            ? 'Merancang perangkat keras elektronika, PCB kustom, dan firmware sistem tertanam berpresisi tinggi untuk instrumen pemantauan lingkungan tersertifikasi KLH.'
            : 'Lulusan Magister (S2) Teknik Elektro spesialisasi Energi Terbarukan — riset optimasi MPPT fotovoltaik berbasis AI (Hybrid BO-DRL) dan simulasi sistem energi PVSyst.'}
        </p>

        {/* Centered Magnetic Action Row */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={() => onNavigate('pengalaman')}
              data-cursor="Jelajahi →"
              className="kinetic-trigger inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white shadow-lg transition-transform active:scale-95"
              style={{ backgroundColor: 'var(--brand-accent)' }}
            >
              <KineticText text="Lihat Pengalaman & Foto" />
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              href={portfolioData.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Chat WA ↗"
              className="kinetic-trigger interactive-pill inline-flex items-center gap-2 px-5 py-3.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
            >
              <Phone className="w-4 h-4" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
              <KineticText text="Chat WhatsApp" />
              <ExternalLink className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />
            </a>
          </Magnetic>

          <Magnetic strength={0.16}>
            <button
              type="button"
              onClick={() => onCopy(portfolioData.contact.email, 'Email')}
              data-cursor={copiedField === 'Email' ? 'Tersalin ✓' : 'Salin Email'}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border theme-surface text-xs font-mono hover:opacity-90 transition-opacity"
            >
              {copiedField === 'Email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Mail className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              )}
              <span>{copiedField === 'Email' ? 'Email Tersalin!' : portfolioData.contact.email}</span>
              {copiedField !== 'Email' && <Copy className="w-3 h-3 opacity-45" aria-hidden="true" />}
            </button>
          </Magnetic>

          <Magnetic strength={0.16}>
            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LinkedIn ↗"
              className="kinetic-trigger interactive-pill inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full border theme-surface text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Linkedin className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
              <KineticText text="LinkedIn" />
              <ExternalLink className="w-3 h-3 opacity-55" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-xs font-mono theme-text-muted">
          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
          <span>{portfolioData.contact.location}</span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span className="hidden sm:inline">Klik foto untuk memperbesar</span>
        </div>
      </div>

      {/* Native <dialog> Full-Size Portrait Lightbox */}
      <dialog
        ref={lightboxRef}
        data-lenis-prevent
        className="spec-dialog"
        aria-labelledby="portrait-lightbox-title"
        onClose={() => setIsLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) {
            closePortraitLightbox();
          }
        }}
      >
        {isLightboxOpen && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="portrait-lightbox-title" className="font-bold text-base sm:text-lg">
                  {portfolioData.name}
                </h2>
                <p className="text-xs sm:text-sm theme-text-secondary">
                  {portfolioData.titles.join(' · ')}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Tutup pratinjau foto"
                  className="p-2 rounded-full border theme-elevated hover:opacity-80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="rounded-2xl overflow-hidden border theme-border theme-elevated flex items-center justify-center p-4">
              <picture>
                <source srcSet="/images/firas-portrait-cutout.webp" type="image/webp" />
                <img
                  src="/images/firas-portrait-cutout.png"
                  alt="Potret penuh Firas Maulana Lasidi, S.T., M.T."
                  width={767}
                  height={1200}
                  className="max-h-[72dvh] w-auto object-contain block"
                />
              </picture>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
