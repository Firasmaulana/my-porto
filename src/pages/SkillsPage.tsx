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
import { getPortfolioData } from '../data/portfolio';
import { KineticText, Magnetic, TiltCard } from '../components/MotionPrimitives';
import { PageId } from './types';
import { useLanguage } from '../i18n/LanguageContext';
import { uiTextByLang } from '../i18n/uiText';

interface SkillsPageProps {
  onNavigate: (page: PageId) => void;
  runScopedTransition: (el: HTMLElement | null, fn: () => void) => void;
  copiedField: string | null;
  onCopy: (text: string, label: string) => void;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({
  onNavigate,
  runScopedTransition,
  copiedField,
  onCopy,
}) => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];
  const skillsUi = ui.skills;

  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('ALL');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [isMarqueePaused, setIsMarqueePaused] = useState<boolean>(false);
  const skillsScopeRef = useRef<HTMLDivElement>(null);

  const filteredSkillCategories = data.skillCategories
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
      {/* Full-Bleed Jet Black Finguard Page Masthead + Search */}
      <section className="finguard-dark-band border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c] block">
              {skillsUi.eyebrow}
            </span>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white outline-none"
            >
              {skillsUi.heading}
            </h1>
            <p className="text-sm sm:text-base text-[#b3b3b3] prose-measure">
              {skillsUi.subtitle}
            </p>
          </div>

          <search className="w-full md:w-72">
            <label htmlFor="skill-search" className="visually-hidden">
              {skillsUi.searchLabel}
            </label>
            <input
              id="skill-search"
              type="search"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder={skillsUi.searchPlaceholder}
              className="w-full px-4 py-2.5 rounded-full bg-[#161616] border border-[#2d2d2d] text-white text-xs sm:text-sm font-mono placeholder:text-[#7a7a7a] focus:border-[#ff4b0c] focus:outline-none"
            />
          </search>
        </div>
      </section>

      {/* Interactive Blaze Orange Marquee Ticker Ribbon */}
      <div
        className="marquee-wrapper border-b border-[#e03c00] py-3.5 overflow-hidden relative bg-[#ff4b0c] text-white no-print"
        data-paused={isMarqueePaused ? 'true' : 'false'}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
            {skillsUi.marqueeHeading}
          </span>
          <button
            type="button"
            onClick={() => setIsMarqueePaused((p) => !p)}
            aria-pressed={isMarqueePaused}
            aria-label={isMarqueePaused ? skillsUi.playAria : skillsUi.pauseAria}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#020202] text-white text-[10px] font-mono font-semibold hover:bg-black/80"
          >
            {isMarqueePaused ? (
              <>
                <Play className="w-2.5 h-2.5" aria-hidden="true" />
                <span>{skillsUi.playLabel}</span>
              </>
            ) : (
              <>
                <Pause className="w-2.5 h-2.5" aria-hidden="true" />
                <span>{skillsUi.pauseLabel}</span>
              </>
            )}
          </button>
        </div>

        <div className="marquee-track items-center" aria-label={skillsUi.marqueeAria}>
          {[...skillsUi.marqueeItems, ...skillsUi.marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= skillsUi.marqueeItems.length ? 'true' : undefined}
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold whitespace-nowrap ${
                i % 2 === 0
                  ? 'bg-[#020202] text-white'
                  : 'bg-white text-[#020202]'
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#ff4b0c]"
                aria-hidden="true"
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label={skillsUi.filterAria}>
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
            <KineticText text={skillsUi.allLabel(data.skillCategories.length)} />
          </button>
          {data.skillCategories.map((cat) => {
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
              <p className="text-sm theme-text-secondary">{skillsUi.noResults(skillQuery)}</p>
              <button
                type="button"
                onClick={() => {
                  setSkillQuery('');
                  setSelectedSkillCategory('ALL');
                }}
                className="text-xs font-semibold underline"
                style={{ color: 'var(--brand-accent)' }}
              >
                {skillsUi.resetSearch}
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
                          {skillsUi.itemCount(cat.skills.length)}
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

        {/* Dedicated Interactive Contact & Collaboration Hub (Finguard Jet Black Block + Inverted White Pill) */}
        <section className="rounded-3xl finguard-dark-band border border-white/10 p-7 sm:p-10 space-y-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b0c]">
                {skillsUi.contactEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none text-white">
                {skillsUi.contactHeading}
              </h2>
            </div>

            <Magnetic strength={0.22}>
              <a
                href={`mailto:${data.contact.email}`}
                data-cursor="Email ↗"
                className="finguard-inverted-pill kinetic-trigger interactive-pill inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm shadow-lg"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <KineticText text={skillsUi.contactCta} />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/15">
            <button
              type="button"
              onClick={() => onCopy(data.contact.email, 'Email')}
              data-cursor={copiedField === 'Email' ? ui.cursorCopied : ui.cursorEmailCopy}
              className="p-4 rounded-2xl bg-[#141414] border border-[#2a2a2a] hover:border-[#ff4b0c] text-left space-y-1.5 transition-colors text-white"
            >
              <div className="flex items-center justify-between text-xs text-[#a3a3a3]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#ff4b0c]" aria-hidden="true" /> {skillsUi.emailCardLabel}
                </span>
                {copiedField === 'Email' ? (
                  <Check className="w-3.5 h-3.5 text-[#ff4b0c]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                )}
              </div>
              <div className="font-mono text-xs font-semibold truncate text-white">
                {copiedField === 'Email' ? skillsUi.copiedSuccess : data.contact.email}
              </div>
            </button>

            <a
              href={data.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={ui.cursorChatWa}
              className="p-4 rounded-2xl bg-[#141414] border border-[#2a2a2a] hover:border-[#ff4b0c] text-left space-y-1.5 transition-colors block text-white"
            >
              <div className="flex items-center justify-between text-xs text-[#a3a3a3]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#ff4b0c]" aria-hidden="true" />{' '}
                  {skillsUi.whatsappCardLabel}
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </div>
              <div className="font-mono text-xs font-semibold text-white">
                {data.contact.phone}
              </div>
            </a>

            <a
              href={data.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LinkedIn ↗"
              className="p-4 rounded-2xl bg-[#141414] border border-[#2a2a2a] hover:border-[#ff4b0c] text-left space-y-1.5 transition-colors block text-white"
            >
              <div className="flex items-center justify-between text-xs text-[#a3a3a3]">
                <span className="inline-flex items-center gap-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-[#ff4b0c]" aria-hidden="true" /> LinkedIn
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </div>
              <div className="font-mono text-xs font-semibold truncate text-[#ff4b0c]">
                /in/firasmaulana21
              </div>
            </a>

            <div className="p-4 rounded-2xl bg-[#141414] border border-[#2a2a2a] text-left space-y-1.5 text-white">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#a3a3a3]">
                <MapPin className="w-3.5 h-3.5 text-[#ff4b0c]" aria-hidden="true" /> {skillsUi.locationCardLabel}
              </div>
              <div className="text-xs font-semibold leading-snug text-white">{data.contact.location}</div>
            </div>
          </div>
        </section>

        {/* Bottom Prev / Back to Home Navigation */}
        <div className="pt-4 border-t theme-border flex items-center justify-between gap-4 no-print">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onNavigate('akademik')}
              data-cursor={`← ${ui.routes.akademik.label}`}
              className="kinetic-trigger inline-flex items-center gap-2 px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <KineticText text={skillsUi.prevBtn} />
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              data-cursor={`${ui.routes.beranda.label} ↺`}
              className="kinetic-trigger inline-flex items-center gap-2 px-5 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-semibold"
              style={{ color: 'var(--brand-accent)' }}
            >
              <KineticText text={skillsUi.homeBtn} />
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </div>
    </div>
  );
};
