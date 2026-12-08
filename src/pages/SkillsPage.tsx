import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { KineticText, Magnetic, TiltCard } from '../components/MotionPrimitives';
import { PageId } from './types';

interface SkillsPageProps {
  onNavigate: (page: PageId) => void;
  runScopedTransition: (el: HTMLElement | null, fn: () => void) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
}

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

export const SkillsPage: React.FC<SkillsPageProps> = ({
  onNavigate,
  runScopedTransition,
  copiedField,
  onCopy,
}) => {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('ALL');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [isMarqueePaused, setIsMarqueePaused] = useState<boolean>(false);
  const skillsScopeRef = useRef<HTMLDivElement>(null);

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
    <div className="page-view-shell">
      {/* Interactive Marquee Ticker Ribbon */}
      <div
        className="marquee-wrapper border-b theme-border py-3.5 overflow-hidden relative theme-elevated no-print"
        data-paused={isMarqueePaused ? 'true' : 'false'}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] uppercase tracking-widest theme-text-muted">
            Ringkasan Teknologi &amp; Sistem Teruji
          </span>
          <button
            type="button"
            onClick={() => setIsMarqueePaused((p) => !p)}
            aria-pressed={isMarqueePaused}
            aria-label={isMarqueePaused ? 'Lanjutkan animasi teks berjalan' : 'Jeda animasi teks berjalan'}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border theme-surface text-[10px] font-mono theme-text-secondary hover:opacity-85"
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
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border theme-surface text-xs font-mono font-medium whitespace-nowrap"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: i % 2 === 0 ? 'var(--brand-accent)' : 'var(--brand-emerald)',
                }}
                aria-hidden="true"
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Page Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b pb-6 theme-border">
          <div className="space-y-2">
            <span
              className="font-mono text-xs font-semibold uppercase tracking-widest block"
              style={{ color: 'var(--brand-accent)' }}
            >
              Halaman 05 — Matriks Keahlian &amp; Kontak
            </span>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight outline-none"
            >
              Kompetensi &amp; Kolaborasi
            </h1>
            <p className="text-sm sm:text-base theme-text-secondary prose-measure">
              Cari keahlian spesifik, saring berdasarkan disiplin rekayasa, atau hubungi saya langsung untuk peluang R&amp;D dan riset.
            </p>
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

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori keahlian">
          <button
            type="button"
            aria-pressed={selectedSkillCategory === 'ALL'}
            onClick={() =>
              runScopedTransition(skillsScopeRef.current, () => setSelectedSkillCategory('ALL'))
            }
            className={`kinetic-trigger px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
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
                className={`kinetic-trigger px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                  isSelected ? 'text-white shadow-sm' : 'theme-surface theme-text-secondary'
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

        {/* Skills Grid */}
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
                      <h2 className="text-base sm:text-lg font-bold">{cat.category}</h2>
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

        {/* Dedicated Interactive Contact & Collaboration Hub */}
        <section className="rounded-3xl border theme-surface p-7 sm:p-10 space-y-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span
                className="font-mono text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--brand-accent)' }}
              >
                Hubungi Saya
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Siap berdiskusi untuk proyek Embedded Systems, IoT, atau Energi Terbarukan?
              </h2>
            </div>

            <Magnetic strength={0.22}>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                data-cursor="Kirim Email"
                className="kinetic-trigger interactive-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white shadow-md"
                style={{ backgroundColor: 'var(--brand-accent)' }}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <KineticText text="Kirim Email Sekarang" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t theme-border">
            <button
              type="button"
              onClick={() => onCopy(portfolioData.contact.email, 'Email')}
              data-cursor={copiedField === 'Email' ? 'Tersalin ✓' : 'Salin'}
              className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5 hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Email
                </span>
                {copiedField === 'Email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                )}
              </div>
              <div className="font-mono text-xs font-semibold truncate">
                {copiedField === 'Email' ? 'Berhasil Disalin!' : portfolioData.contact.email}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onCopy(portfolioData.contact.phone, 'Nomor Telepon')}
              data-cursor={copiedField === 'Nomor Telepon' ? 'Tersalin ✓' : 'Salin'}
              className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5 hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" /> Telepon / WhatsApp
                </span>
                {copiedField === 'Nomor Telepon' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                )}
              </div>
              <div className="font-mono text-xs font-semibold">
                {copiedField === 'Nomor Telepon' ? 'Berhasil Disalin!' : portfolioData.contact.phone}
              </div>
            </button>

            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Buka ↗"
              className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5 hover:opacity-90 transition-opacity block"
            >
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" /> LinkedIn
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </div>
              <div className="font-mono text-xs font-semibold truncate" style={{ color: 'var(--brand-accent)' }}>
                /in/firasmaulana21
              </div>
            </a>

            <div className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs theme-text-muted">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Domisili
              </div>
              <div className="text-xs font-semibold leading-snug">
                {portfolioData.contact.location}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Prev / Back to Home Navigation */}
        <div className="pt-4 border-t theme-border flex items-center justify-between gap-4 no-print">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onNavigate('akademik')}
              data-cursor="← Akademik"
              className="kinetic-trigger inline-flex items-center gap-2 px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <KineticText text="Akademik & Riset" />
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              data-cursor="Beranda ↺"
              className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
              style={{ color: 'var(--brand-accent)' }}
            >
              <KineticText text="Kembali ke Beranda" />
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </div>
    </div>
  );
};
