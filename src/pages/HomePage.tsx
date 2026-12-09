import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { portfolioData, ProjectDetail } from '../data/portfolio';
import {
  KineticText,
  TiltCard,
  Reveal,
} from '../components/MotionPrimitives';
import { InteractivePortraitHero } from '../components/InteractivePortraitHero';
import { InteractiveHeroDeck } from '../components/InteractiveHeroDeck';
import { PageId } from './types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onInspectProject: (project: ProjectDetail) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
  introReady: boolean;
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
      'Telusuri 6 modul kompetensi interaktif (Energi Terbarukan, Embedded Systems, PCB EasyEDA, PID/MPC/AI, CAD/3D/CNC) dan kanal kolaborasi langsung.',
    highlight: '6 Modul Kompetensi • Pencarian Instan',
    icon: Layers,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectProject,
  copiedField,
  onCopy,
  introReady,
}) => {
  return (
    <div className="page-view-shell">
      {/* =================================================================
          1. BAZIL-INSPIRED INTERACTIVE PORTRAIT & CURSOR PARALLAX HERO
         ================================================================= */}
      <InteractivePortraitHero
        onNavigate={onNavigate}
        copiedField={copiedField}
        onCopy={onCopy}
        introReady={introReady}
      />

      {/* =================================================================
          2. KEY CREDENTIALS + PROFILE SUMMARY & DRAGGABLE SHOWCASE DECK
         ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6 space-y-14">
        {/* 3 Key Credentials Strip (Pengalaman Kerja, IPK S2, IPK S1) */}
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="list">
          {portfolioData.stats.map((stat, idx) => (
            <li key={stat.label}>
              <Reveal delayMs={idx * 60}>
                <TiltCard
                  maxTilt={3.2}
                  className="rounded-2xl p-6 flex flex-col justify-between gap-2 h-full"
                >
                  <span
                    className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight relative z-10"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {stat.value}
                  </span>
                  <div className="relative z-10">
                    <div className="font-bold text-sm sm:text-base">{stat.label}</div>
                    <div className="text-xs sm:text-sm theme-text-secondary mt-0.5">
                      {stat.sublabel}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Profile Overview + Interactive Draggable Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
          <div className="lg:col-span-6 space-y-4">
            <Reveal>
              <span
                className="font-mono text-xs font-semibold uppercase tracking-widest block"
                style={{ color: 'var(--brand-accent)' }}
              >
                Profil Profesional
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                Menghubungkan Rekayasa Perangkat Keras, Firmware &amp; Kecerdasan Buatan
              </h2>
              <p className="text-sm sm:text-base leading-relaxed theme-text-secondary mt-3 prose-measure">
                {portfolioData.summary}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <InteractiveHeroDeck
                projects={portfolioData.featuredProjects}
                onInspect={onInspectProject}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. EXPLORE PORTFOLIO CHAPTERS (Interactive Multi-Page Directory)
         ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t pt-12 theme-border">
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
