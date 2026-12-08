import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  ArrowUpRight,
  Briefcase,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { portfolioData, ProjectDetail } from '../data/portfolio';
import {
  Magnetic,
  KineticText,
  TiltCard,
  Reveal,
  PixelTrailCanvas,
} from '../components/MotionPrimitives';
import { InteractiveHeroDeck } from '../components/InteractiveHeroDeck';
import { PageId } from './types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onInspectProject: (project: ProjectDetail) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
}

const portalCards: {
  page: PageId;
  code: string;
  title: string;
  description: string;
  highlight: string;
  icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  {
    page: 'pengalaman',
    code: '02',
    title: 'Pengalaman Kerja & Foto',
    description:
      'PT Artium Multikarya Indonesia (R&D Staff), PT PLN (Persero) UP3 Bandung, & Wirausaha Mandiri — lengkap dengan galeri dokumentasi kegiatan.',
    highlight: '3 Pengalaman • 7 Slot Foto Kegiatan',
    icon: Briefcase,
  },
  {
    page: 'proyek',
    code: '03',
    title: 'Produk R&D & Sistem Kendali',
    description:
      'Bedah arsitektur AQMS tersertifikasi KLH, HVAS Digital Flow Recorder (DFR25-A0), Personal Air Pump PID/OTA, dan Hybrid BO-DRL MPPT.',
    highlight: '4 Sistem Unggulan • Spesifikasi Lengkap',
    icon: Cpu,
  },
  {
    page: 'akademik',
    code: '04',
    title: 'Pendidikan, Publikasi & Lab',
    description:
      'S2 Energi Terbarukan (IPK 3.60) & S1 Sistem Tertanam Universitas Telkom, publikasi Emitor & Serambi Engineering, serta Lab Sensor & APTRG.',
    highlight: '2 Jurnal Ilmiah • 2 Laboratorium Riset',
    icon: GraduationCap,
  },
  {
    page: 'keahlian',
    code: '05',
    title: 'Matriks Keahlian & Kontak',
    description:
      'Telusuri 6 modul kompetensi interaktif (Energi Terbarukan, ESP32-S3, PCB EasyEDA, PID/MPC/AI, CAD/3D/CNC) dan kanal kolaborasi langsung.',
    highlight: '6 Modul Kompetensi • Pencarian Instan',
    icon: Layers,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectProject,
  copiedField,
  onCopy,
}) => {
  return (
    <div className="page-view-shell">
      {/* =================================================================
          HERO SECTION WITH INTERACTIVE PIXEL TRAIL CANVAS & 3D CARD DECK
         ================================================================= */}
      <section className="relative overflow-x-clip border-b theme-border pt-10 pb-16 sm:pt-16 sm:pb-20">
        <PixelTrailCanvas />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Bold Kinetic Editorial Typography */}
            <div className="lg:col-span-7 space-y-6">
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

              <h1
                id="page-heading"
                tabIndex={-1}
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.08] outline-none"
              >
                <span className="hero-mask">
                  <span className="hero-line-reveal" style={{ animationDelay: '30ms' }}>
                    Firas Maulana Lasidi,
                  </span>
                </span>
                <span className="hero-mask">
                  <span
                    className="hero-line-reveal"
                    style={{ animationDelay: '130ms', color: 'var(--brand-accent)' }}
                  >
                    Embedded &amp; Energy R&amp;D.
                  </span>
                </span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed theme-text-secondary prose-measure">
                {portfolioData.summary}
              </p>

              {/* Magnetic Interactive CTA & Quick Copy Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Magnetic strength={0.22}>
                  <button
                    type="button"
                    onClick={() => onNavigate('pengalaman')}
                    data-cursor="Jelajahi →"
                    className="kinetic-trigger inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-xs sm:text-sm text-white shadow-md transition-transform active:scale-95"
                    style={{ backgroundColor: 'var(--brand-accent)' }}
                  >
                    <KineticText text="Lihat Pengalaman & Foto" />
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    onClick={() => onCopy(portfolioData.contact.email, 'Email')}
                    data-cursor={copiedField === 'Email' ? 'Tersalin ✓' : 'Salin Email'}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs font-mono theme-surface hover:opacity-90 transition-opacity"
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
                  <button
                    type="button"
                    onClick={() => onCopy(portfolioData.contact.phone, 'Nomor Telepon')}
                    data-cursor={copiedField === 'Nomor Telepon' ? 'Tersalin ✓' : 'Salin HP'}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs font-mono theme-surface hover:opacity-90 transition-opacity"
                  >
                    {copiedField === 'Nomor Telepon' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                    )}
                    <span>{copiedField === 'Nomor Telepon' ? 'Tersalin!' : portfolioData.contact.phone}</span>
                  </button>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <a
                    href={portfolioData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LinkedIn ↗"
                    className="kinetic-trigger interactive-pill inline-flex items-center gap-1.5 px-4 py-3 rounded-full border text-xs font-semibold theme-surface hover:opacity-90 transition-opacity"
                  >
                    <Linkedin className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
                    <KineticText text="LinkedIn" />
                    <ExternalLink className="w-3 h-3 opacity-55" aria-hidden="true" />
                  </a>
                </Magnetic>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono theme-text-muted">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />
                <span>{portfolioData.contact.location}</span>
              </div>
            </div>

            {/* Right: Interactive 3D Tactile Stacked Deck */}
            <div className="lg:col-span-5">
              <InteractiveHeroDeck
                projects={portfolioData.featuredProjects}
                onInspect={onInspectProject}
              />
            </div>
          </div>

          {/* 4 Key Impact Metrics Strip */}
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4" role="list">
            {portfolioData.stats.map((stat, idx) => (
              <li key={stat.label}>
                <Reveal delayMs={idx * 60}>
                  <TiltCard
                    maxTilt={3.2}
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
          EXPLORE PORTFOLIO CHAPTERS (Interactive Multi-Page Directory)
         ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span
              className="font-mono text-xs font-semibold uppercase tracking-widest block"
              style={{ color: 'var(--brand-accent)' }}
            >
              Eksplorasi Halaman
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Pilih Bagian yang Ingin Anda Telusuri
            </h2>
          </div>
          <p className="text-xs sm:text-sm theme-text-secondary max-w-sm">
            Setiap bagian dipisahkan dalam halaman khusus agar nyaman dibaca, lapang, dan tetap interaktif.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5" role="list">
          {portalCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <li key={card.page}>
                <Reveal delayMs={idx * 60} className="h-full">
                  <TiltCard
                    maxTilt={3.8}
                    cursorLabel="Buka →"
                    className="rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(card.page)}
                      className="text-left w-full h-full flex flex-col justify-between gap-5 relative z-10 group focus-visible:outline-none"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-2.5">
                            <span
                              className="w-9 h-9 rounded-xl border theme-elevated flex items-center justify-center"
                              style={{ color: 'var(--brand-accent)' }}
                            >
                              <Icon className="w-4 h-4" aria-hidden={true} />
                            </span>
                            <span className="font-mono text-xs font-semibold theme-text-muted">
                              HALAMAN {card.code}
                            </span>
                          </div>

                          <span
                            className="w-9 h-9 rounded-full border theme-elevated flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            style={{ color: 'var(--brand-accent)' }}
                            aria-hidden="true"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight">{card.title}</h3>
                        <p className="text-sm theme-text-secondary leading-relaxed">
                          {card.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t theme-border flex items-center justify-between text-xs font-mono">
                        <span style={{ color: 'var(--brand-emerald)' }} className="font-semibold">
                          {card.highlight}
                        </span>
                        <span style={{ color: 'var(--brand-accent)' }} className="font-semibold">
                          <KineticText text="Buka Halaman" />
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
