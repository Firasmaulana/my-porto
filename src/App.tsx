import React, { useState, useRef, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import { Printer, X } from 'lucide-react';
import { getPortfolioData, ProjectDetail } from './data/portfolio';
import { ThemeToggle } from './components/ThemeToggle';
import {
  CustomCursor,
  TouchRippleFeedback,
  Magnetic,
  KineticText,
  prefersReducedMotion,
} from './components/MotionPrimitives';
import { FloatingMinimap } from './components/FloatingMinimap';
import {
  OpeningPreloader,
  PageTransitionCurtain,
  PageCurtainState,
} from './components/PageTransitions';
import { PageId, ROUTES, parseHashToPage } from './pages/types';
import { HomePage } from './pages/HomePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AcademicPage } from './pages/AcademicPage';
import { SkillsPage } from './pages/SkillsPage';
import { LanguageToggle, useLanguage } from './i18n/LanguageContext';
import { uiTextByLang } from './i18n/uiText';

export const App: React.FC = () => {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const ui = uiTextByLang[lang];

  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'beranda'
  );
  const [introReady, setIntroReady] = useState<boolean>(() => prefersReducedMotion());
  const [isPreloaderActive, setIsPreloaderActive] = useState<boolean>(
    () => !prefersReducedMotion()
  );
  const [curtainState, setCurtainState] = useState<PageCurtainState>({
    status: 'idle',
    direction: 'forward',
    code: '01',
    label: ui.routes.beranda.label,
    key: 0,
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const activePageRef = useRef<PageId>(activePage);
  activePageRef.current = activePage;

  const uiRef = useRef(ui);
  uiRef.current = ui;

  const transitionTimersRef = useRef<{ swap?: number; finish?: number }>({});

  const selectedProject: ProjectDetail | null = selectedProjectId
    ? data.featuredProjects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  // Initialize Lenis buttery-smooth inertial scroll (and auto-pause when any <dialog> is open)
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => Boolean(node.closest('dialog[open]')),
    });
    lenisRef.current = lenis;

    const syncDialogScrollLock = () => {
      const hasOpenDialog = Boolean(document.querySelector('dialog[open]'));
      if (hasOpenDialog) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const dialogObserver = new MutationObserver(syncDialogScrollLock);
    dialogObserver.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['open'],
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      dialogObserver.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while opening preloader or full-screen page curtain is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const hasOpenDialog = Boolean(document.querySelector('dialog[open]'));
    if (isPreloaderActive || curtainState.status !== 'idle' || hasOpenDialog) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isPreloaderActive, curtainState.status]);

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

  // Update <title> on page OR language change for accessibility
  useEffect(() => {
    document.title = ui.routes[activePage].pageTitle;
  }, [activePage, ui]);

  // Cleanup any active transition timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimersRef.current.swap) window.clearTimeout(transitionTimersRef.current.swap);
      if (transitionTimersRef.current.finish)
        window.clearTimeout(transitionTimersRef.current.finish);
    };
  }, []);

  // Full-Screen Staggered Pixel-Curtain Page Transition
  const navigateToPage = useCallback((nextPage: PageId, updateHash = true) => {
    const current = activePageRef.current;
    if (nextPage === current) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: false });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
      return;
    }

    const currentIdx = ROUTES.find((r) => r.id === current)?.index ?? 0;
    const nextIdx = ROUTES.find((r) => r.id === nextPage)?.index ?? 0;
    const direction: 'forward' | 'backward' = nextIdx >= currentIdx ? 'forward' : 'backward';
    const nextMeta = ROUTES[nextIdx] ?? ROUTES[0];
    const nextLabel = uiRef.current.routes[nextPage].label;

    const commitPageSwap = () => {
      setActivePage(nextPage);
      setLiveAnnouncement(uiRef.current.navAnnouncement(nextLabel));

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      if (updateHash && typeof window !== 'undefined') {
        const targetHash = `#${nextPage}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }

      requestAnimationFrame(() => {
        const heading = document.getElementById('page-heading');
        heading?.focus({ preventScroll: true });
      });
    };

    if (prefersReducedMotion()) {
      commitPageSwap();
      return;
    }

    if (transitionTimersRef.current.swap) window.clearTimeout(transitionTimersRef.current.swap);
    if (transitionTimersRef.current.finish) window.clearTimeout(transitionTimersRef.current.finish);

    const transitionKey = Date.now();

    setCurtainState({
      status: 'entering',
      direction,
      code: nextMeta.code,
      label: nextLabel,
      key: transitionKey,
    });

    transitionTimersRef.current.swap = window.setTimeout(() => {
      commitPageSwap();

      setCurtainState({
        status: 'exiting',
        direction,
        code: nextMeta.code,
        label: nextLabel,
        key: transitionKey,
      });

      transitionTimersRef.current.finish = window.setTimeout(() => {
        setCurtainState((prev) => ({ ...prev, status: 'idle' }));
      }, 460);
    }, 380);
  }, []);

  // Listen for browser Back/Forward navigation
  useEffect(() => {
    const onHashOrPop = () => {
      const target = parseHashToPage(window.location.hash);
      if (target !== activePageRef.current) {
        navigateToPage(target, false);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, [navigateToPage]);

  // Element-scoped view transitions for in-page category filters
  const runScopedTransition = useCallback((scopeEl: HTMLElement | null, updateFn: () => void) => {
    if (
      scopeEl &&
      !prefersReducedMotion() &&
      'startViewTransition' in Element.prototype &&
      typeof (
        scopeEl as unknown as {
          startViewTransition?: (cb: () => void) => { ready: Promise<void> };
        }
      ).startViewTransition === 'function'
    ) {
      const transition = (
        scopeEl as unknown as {
          startViewTransition: (cb: () => void) => { ready: Promise<void> };
        }
      ).startViewTransition(() => {
        flushSync(updateFn);
      });
      transition.ready.catch(() => {});
    } else {
      updateFn();
    }
  }, []);

  const openProjectModal = useCallback((project: ProjectDetail) => {
    setSelectedProjectId(project.id);
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  }, []);

  const closeProjectModal = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setLiveAnnouncement(uiRef.current.copiedAnnouncement(label));
      setTimeout(() => {
        setCopiedField(null);
      }, 2500);
    } catch {
      setLiveAnnouncement(uiRef.current.copyFailedAnnouncement(label));
    }
  }, []);

  const handlePreloaderRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderActive(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-[#ff4b0c]/25 pb-20">
      {/* 1. Opening Editorial Preloader Curtain */}
      <OpeningPreloader
        onRevealStart={handlePreloaderRevealStart}
        onComplete={handlePreloaderComplete}
      />

      {/* 2. Full-Screen Staggered Pixel-Curtain Page Transition */}
      <PageTransitionCurtain state={curtainState} />

      {/* 3. Tactile Magnetic Cursor (Desktop) & Touch Tap Ripple Feedback (Mobile) */}
      <CustomCursor />
      <TouchRippleFeedback />

      {/* Top Scroll Progress Indicator */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Centralized Polite Live Region */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Skip Link */}
      <a href="#page-heading" className="skip-link visually-hidden">
        {ui.skipToContent}
      </a>

      {/* =================================================================
          TOP EDITORIAL MULTI-PAGE NAVIGATION BAR
         ================================================================= */}
      <header className="vt-header sticky top-0 z-40 backdrop-blur-md border-b theme-border bg-[var(--bg-canvas)]/88">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('beranda');
            }}
            data-cursor={ui.cursorHome}
            className="kinetic-trigger inline-flex items-center gap-2.5 font-display font-bold text-sm sm:text-base tracking-tight shrink-0"
          >
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--brand-accent)' }}
              aria-hidden="true"
            />
            <KineticText text="Firas Maulana" />
          </a>

          {/* Primary Top Page Links (Desktop) */}
          <nav aria-label={ui.navMainAria} className="hidden md:block">
            <ul className="flex items-center gap-1" role="list">
              {ROUTES.map((route) => {
                const isActive = activePage === route.id;
                const routeLabel = ui.routes[route.id].label;
                return (
                  <li key={route.id}>
                    <a
                      href={`#${route.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToPage(route.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`kinetic-trigger inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? 'theme-surface border shadow-sm'
                          : 'theme-text-secondary hover:opacity-100'
                      }`}
                      style={
                        isActive
                          ? {
                              color: 'var(--brand-accent)',
                              borderColor:
                                'color-mix(in oklab, var(--brand-accent) 35%, var(--border-subtle))',
                            }
                          : undefined
                      }
                    >
                      <span className="font-mono text-[10px] opacity-60">{route.code}</span>
                      <KineticText text={routeLabel} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Language (ID/EN), Theme, and Print Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 no-print shrink-0">
            <LanguageToggle />
            <ThemeToggle />
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={() => window.print()}
                data-cursor={ui.cursorPrint}
                className="kinetic-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold theme-surface hover:opacity-90 transition-opacity"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <KineticText text={ui.printLabel} className="hidden sm:inline-flex" />
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* =================================================================
          ACTIVE PAGE CONTENT LANDMARK
         ================================================================= */}
      <main className="flex-1">
        {activePage === 'beranda' && (
          <HomePage
            key="page-beranda"
            onNavigate={navigateToPage}
            onInspectProject={openProjectModal}
            copiedField={copiedField}
            onCopy={handleCopy}
            introReady={introReady}
          />
        )}

        {activePage === 'pengalaman' && (
          <ExperiencePage
            key="page-pengalaman"
            onNavigate={navigateToPage}
            runScopedTransition={runScopedTransition}
          />
        )}

        {activePage === 'proyek' && (
          <ProjectsPage
            key="page-proyek"
            onNavigate={navigateToPage}
            onInspectProject={openProjectModal}
          />
        )}

        {activePage === 'akademik' && (
          <AcademicPage
            key="page-akademik"
            onNavigate={navigateToPage}
            runScopedTransition={runScopedTransition}
          />
        )}

        {activePage === 'keahlian' && (
          <SkillsPage
            key="page-keahlian"
            onNavigate={navigateToPage}
            runScopedTransition={runScopedTransition}
            copiedField={copiedField}
            onCopy={handleCopy}
          />
        )}
      </main>

      {/* =================================================================
          FLOATING MULTI-PAGE DOCK
         ================================================================= */}
      <FloatingMinimap activePage={activePage} onNavigate={navigateToPage} />

      {/* =================================================================
          NATIVE <dialog> FOR HARDWARE ARCHITECTURE INSPECTION
         ================================================================= */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        className="spec-dialog"
        aria-labelledby="modal-project-title"
        onClose={() => setSelectedProjectId(null)}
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
                  aria-label={ui.modal.closeAria}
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
                  {ui.modal.archHeading}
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
                  {ui.modal.specsHeading}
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
                  {ui.modal.outputLabel}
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
                  {ui.modal.closeBtn}
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>

      {/* =================================================================
          SIGNATURE BLAZE ORANGE FOOTER (Finguard Style)
         ================================================================= */}
      <footer className="finguard-footer mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/85">
          <p className="font-semibold text-white">
            © {new Date().getFullYear()} {data.name}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono">
            <a href={`mailto:${data.contact.email}`} className="hover:text-white hover:underline transition-colors">
              {data.contact.email}
            </a>
            <span className="opacity-55">·</span>
            <a
              href={data.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={ui.cursorChatWa}
              className="hover:text-white hover:underline transition-colors"
            >
              WhatsApp {data.contact.phone}
            </a>
            <span className="opacity-55">·</span>
            <a
              href={data.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline transition-colors"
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
