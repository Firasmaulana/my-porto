import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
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
import { KineticText, Magnetic, Reveal, TiltCard } from '../components/MotionPrimitives';
import {
  CodyPillButton,
  CodyPillLink,
  DraggableCellMarquee,
  SectionHeadingRule,
} from '../components/CodyPrimitives';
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
      {/* Architectural Cell-Divided Draggable Ticker Ribbon (Cody Brown Inspired) */}
      <div className="no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-widest theme-text-muted">
            {skillsUi.marqueeHeading} · {ui.home.marqueeDragHint}
          </span>
          <button
            type="button"
            onClick={() => setIsMarqueePaused((p) => !p)}
            aria-pressed={isMarqueePaused}
            aria-label={isMarqueePaused ? skillsUi.playAria : skillsUi.pauseAria}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border theme-surface text-[10px] font-mono theme-text-secondary hover:opacity-85"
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

        <DraggableCellMarquee
          items={skillsUi.marqueeItems}
          paused={isMarqueePaused}
          ariaLabel={skillsUi.marqueeAria}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Editorial Self-Drawing Hairline Header + Search */}
        <SectionHeadingRule
          asH1
          eyebrow={skillsUi.eyebrow}
          heading={skillsUi.heading}
          subtitle={skillsUi.subtitle}
          rightSlot={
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
                className="w-full px-4 py-2.5 rounded-full border theme-surface text-xs sm:text-sm font-mono placeholder:opacity-60"
              />
            </search>
          }
        />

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
            <ul className="cbd-spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {filteredSkillCategories.map((cat, idx) => (
                <li key={cat.id} className="cbd-project-card">
                  <Reveal delayMs={idx * 55} className="h-full">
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
                  </Reveal>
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
                {skillsUi.contactEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {skillsUi.contactHeading}
              </h2>
            </div>

            <Magnetic strength={0.2}>
              <CodyPillLink
                href={`mailto:${data.contact.email}`}
                label={skillsUi.contactCta}
                variant="primary"
                cursorLabel="Email ↗"
              />
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t theme-border">
            <button
              type="button"
              onClick={() => onCopy(data.contact.email, 'Email')}
              data-cursor={copiedField === 'Email' ? ui.cursorCopied : ui.cursorEmailCopy}
              className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5 hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" /> {skillsUi.emailCardLabel}
                </span>
                {copiedField === 'Email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                )}
              </div>
              <div className="font-mono text-xs font-semibold truncate">
                {copiedField === 'Email' ? skillsUi.copiedSuccess : data.contact.email}
              </div>
            </button>

            <a
              href={data.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={ui.cursorChatWa}
              className="p-4 rounded-2xl border theme-elevated text-left space-y-1.5 hover:opacity-90 transition-opacity block"
            >
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" style={{ color: 'var(--brand-emerald)' }} aria-hidden="true" />{' '}
                  {skillsUi.whatsappCardLabel}
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </div>
              <div className="font-mono text-xs font-semibold" style={{ color: 'var(--brand-emerald)' }}>
                {data.contact.phone}
              </div>
            </a>

            <a
              href={data.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LinkedIn ↗"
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
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> {skillsUi.locationCardLabel}
              </div>
              <div className="text-xs font-semibold leading-snug">{data.contact.location}</div>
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
            <CodyPillButton
              label={skillsUi.homeBtn}
              variant="outline"
              cursorLabel={`${ui.routes.beranda.label} ↺`}
              onClick={() => onNavigate('beranda')}
            />
          </Magnetic>
        </div>
      </div>
    </div>
  );
};
