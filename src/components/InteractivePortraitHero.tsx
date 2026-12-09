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
  Phone,
  ShieldCheck,
  Sparkles,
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
}

export const InteractivePortraitHero: React.FC<InteractivePortraitHeroProps> = ({
  onNavigate,
  copiedField,
  onCopy,
}) => {
  const [activePersona, setActivePersona] = useState<HeroPersona>('embedded');

  const sectionRef = useRef<HTMLElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
        targetNx = (relX / rect.width - 0.5) * 2; // [-1, 1]
        targetNy = (relY / rect.height - 0.5) * 2; // [-1, 1]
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
        // Gentle idle float when pointer is outside hero
        const time = performance.now() * 0.0012;
        const idleX = isHovered ? 0 : Math.sin(time) * 0.16;
        const idleY = isHovered ? 0 : Math.cos(time * 0.8) * 0.12;

        currentNx += (targetNx + idleX - currentNx) * 0.085;
        currentNy += (targetNy + idleY - currentNy) * 0.085;
        currentPixelX += (targetPixelX - currentPixelX) * 0.1;
        currentPixelY += (targetPixelY - currentPixelY) * 0.1;

        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${(currentPixelX - 260).toFixed(1)}px, ${(currentPixelY - 260).toFixed(1)}px, 0)`;
        }

        if (backTextRef.current) {
          backTextRef.current.style.transform = `translate3d(${(-currentNx * 14).toFixed(1)}px, ${(-currentNy * 8).toFixed(1)}px, 0)`;
        }

        if (portraitRef.current) {
          const rx = (-currentNy * 8.5).toFixed(2);
          const ry = (currentNx * 9.5).toFixed(2);
          const tx = (currentNx * 22).toFixed(1);
          const ty = (currentNy * 16).toFixed(1);
          portraitRef.current.style.transform = `perspective(1100px) translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }

        if (ghostTextRef.current) {
          ghostTextRef.current.style.transform = `translate3d(${(-currentNx * 14).toFixed(1)}px, ${(-currentNy * 8).toFixed(1)}px, 0)`;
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
          positionClass: 'lg:top-[16%] lg:left-[2%]',
          icon: ShieldCheck,
        },
        {
          id: 'b-hvas',
          label: 'HVAS & Flow Recorder',
          sublabel: 'Custom PCB & Firmware C++17',
          page: 'pengalaman',
          positionClass: 'lg:bottom-[18%] lg:left-[4%]',
          icon: Cpu,
        },
        {
          id: 'b-rtos',
          label: 'FreeRTOS + LVGL GUI',
          sublabel: 'Closed-Loop PID & OTA',
          page: 'keahlian',
          positionClass: 'lg:top-[20%] lg:right-[2%]',
          icon: Sparkles,
        },
        {
          id: 'b-exp',
          label: '2 Tahun R&D Industri',
          sublabel: 'PT Artium Multikarya',
          page: 'pengalaman',
          positionClass: 'lg:bottom-[15%] lg:right-[4%]',
          icon: Zap,
        },
      ]
    : [
        {
          id: 'b-s2',
          label: 'Magister S2 (IPK 3.60)',
          sublabel: 'Energi Terbarukan — Tel-U',
          page: 'akademik',
          positionClass: 'lg:top-[16%] lg:left-[2%]',
          icon: GraduationCap,
        },
        {
          id: 'b-mppt',
          label: 'Hybrid BO-DRL MPPT',
          sublabel: 'Optimasi AI Sistem PV',
          page: 'proyek',
          positionClass: 'lg:bottom-[18%] lg:left-[4%]',
          icon: Zap,
        },
        {
          id: 'b-jurnal',
          label: 'Publikasi Jurnal Emitor',
          sublabel: 'Vol. 26 No. 2 (Juli 2026)',
          page: 'akademik',
          positionClass: 'lg:top-[20%] lg:right-[2%]',
          icon: Sparkles,
        },
        {
          id: 'b-pvsyst',
          label: 'Simulasi PVSyst & Daya',
          sublabel: 'Sistem Fotovoltaik Dinamis',
          page: 'keahlian',
          positionClass: 'lg:bottom-[15%] lg:right-[4%]',
          icon: ShieldCheck,
        },
      ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b theme-border pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      {/* Subtle Interactive Pixel Grid Trail */}
      <PixelTrailCanvas />

      {/* Dynamic Cursor-Following Warm Studio Halo Glow */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[520px] h-[520px] rounded-full blur-3xl opacity-35 transition-colors duration-700 will-change-transform no-print"
        style={{
          background: isEmbedded
            ? 'radial-gradient(circle, color-mix(in oklab, var(--brand-accent) 45%, transparent) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(236, 208, 111, 0.55) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Top Greeting Pill (Bazil-style friendly editorial intro) */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border theme-surface shadow-sm text-xs sm:text-sm font-medium mb-5 sm:mb-7">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: isEmbedded ? 'var(--brand-emerald)' : '#d99b26' }}
            aria-hidden="true"
          />
          <span>
            Halo, saya <strong>Firas Maulana Lasidi, S.T., M.T.</strong>
          </span>
        </div>

        {/* =================================================================
            CENTERED INTERACTIVE BAZIL-STYLE PORTRAIT & DUAL TYPOGRAPHY STAGE
           ================================================================= */}
        <div className="relative w-full max-w-5xl min-h-[390px] sm:min-h-[470px] lg:min-h-[520px] flex items-center justify-center my-2">
          {/* Layer 1: Giant Interactive Split Display Titles (Behind Portrait) */}
          <h1
            id="page-heading"
            tabIndex={-1}
            className="relative z-10 w-full flex flex-col items-center justify-center gap-1 sm:gap-2 outline-none select-none"
          >
            <div ref={backTextRef} className="flex flex-col items-center gap-1 sm:gap-2 will-change-transform">
              <button
                type="button"
                onMouseEnter={() => setActivePersona('embedded')}
                onFocus={() => setActivePersona('embedded')}
                onClick={() => setActivePersona('embedded')}
                data-cursor="Embedded R&D"
                className={`bazil-display-word cursor-pointer bg-transparent border-0 p-0 ${
                  isEmbedded ? 'is-solid' : 'is-outlined'
                }`}
              >
                Embedded Engineer
              </button>

              <button
                type="button"
                onMouseEnter={() => setActivePersona('energy')}
                onFocus={() => setActivePersona('energy')}
                onClick={() => setActivePersona('energy')}
                data-cursor="Energi Terbarukan"
                className={`bazil-display-word cursor-pointer bg-transparent border-0 p-0 ${
                  !isEmbedded ? 'is-solid' : 'is-outlined'
                }`}
              >
                &amp; Energy Researcher
              </button>
            </div>
          </h1>

          {/* Layer 2: Cursor-Tracking 3D Framed Portrait of Firas */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
            <div
              ref={portraitRef}
              onClick={() =>
                setActivePersona((prev) => (prev === 'embedded' ? 'energy' : 'embedded'))
              }
              data-cursor="Firas M. Lasidi"
              className="pointer-events-auto cursor-pointer relative w-[215px] sm:w-[270px] lg:w-[305px] aspect-[4/5] rounded-[2rem] overflow-hidden bazil-portrait-frame will-change-transform transition-shadow duration-500"
              style={{
                backgroundColor: '#f1f3f5',
              }}
            >
              <img
                src="/images/firas-portrait.jpg"
                alt="Potret Firas Maulana Lasidi, S.T., M.T."
                width={480}
                height={600}
                fetchPriority="high"
                className="w-full h-full object-cover object-top block select-none transition-transform duration-500 hover:scale-[1.03]"
                draggable={false}
              />

              {/* Subtle Editorial Bottom Gradient & Live Mode Tag inside Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end justify-between p-3.5"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white/95 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
                  {isEmbedded ? 'Embedded & IoT R&D' : 'Renewable Energy AI'}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/60"
                  style={{ backgroundColor: isEmbedded ? '#34d399' : '#ecd06f' }}
                />
              </div>
            </div>
          </div>

          {/* Layer 3: Crisp Hollow Ghost Outline Typography Weaving IN FRONT of Portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            <div ref={ghostTextRef} className="flex flex-col items-center gap-1 sm:gap-2 will-change-transform">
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
                  className={`pointer-events-auto absolute ${badge.positionClass} max-w-[235px] text-left p-3.5 rounded-2xl border theme-surface/95 backdrop-blur-md shadow-xl hover:scale-105 transition-shadow will-change-transform`}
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

        {/* Subtitle & Location Tagline */}
        <p className="mt-5 text-sm sm:text-base theme-text-secondary max-w-2xl leading-relaxed">
          {isEmbedded
            ? 'Merancang perangkat keras elektronika, PCB kustom, dan firmware sistem tertanam berpresisi tinggi untuk instrumen pemantauan lingkungan tersertifikasi KLH.'
            : 'Lulusan Magister (S2) Teknik Elektro spesialisasi Energi Terbarukan — riset optimasi MPPT fotovoltaik berbasis AI (Hybrid BO-DRL) dan simulasi sistem energi PVSyst.'}
        </p>

        {/* Bazil-Inspired Centered Magnetic Action Row */}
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
          <span className="hidden sm:inline">Arahkan kursor pada judul &amp; foto untuk interaksi</span>
        </div>
      </div>
    </section>
  );
};
