import React, { useState, useRef, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import { FileDown, X } from 'lucide-react';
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
  InsetAtmosphericFooter,
  LiveLocalClock,
  RollingChars,
} from './components/CodyPrimitives';
import {
  OpeningPreloader,
  PageTransitionCurtain,
  PageCurtainState,
} from './components/PageTransitions';
import { PageId, ROUTES, getPagePath, parseLocationToPage } from './pages/types';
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
    typeof window !== 'undefined'
      ? parseLocationToPage(window.location.pathname, window.location.hash)
      : 'beranda'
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
  const [isHeaderScrolled, setIsHeaderScrolled] = useState<boolean>(false);
  const [isMobileNavTucked, setIsMobileNavTucked] = useState<boolean>(false);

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

  // Update <title>, canonical URL, and og:url on page OR language change
  useEffect(() => {
    document.title = ui.routes[activePage].pageTitle;
    const canonicalUrl = `https://firasmaulanalasidi.vercel.app${
      activePage === 'beranda' ? '/' : getPagePath(activePage)
    }`;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonicalUrl;
    const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.content = canonicalUrl;
  }, [activePage, ui]);

  // Normalize legacy hash URLs (e.g. /#pengalaman -> /pengalaman) cleanly on first load
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const fromHash = parseLocationToPage(window.location.pathname, window.location.hash);
      const targetPath = getPagePath(fromHash);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.replaceState(null, '', targetPath);
      }
    }
  }, []);

  // Morphing Floating Capsule Header (scrollY > 60) + Mobile Smart Auto-Hide on Scroll Down
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        setIsHeaderScrolled(y > 60);

        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          if (y > 140 && y > lastY + 8) {
            setIsMobileNavTucked(true);
          } else if (y < lastY - 6 || y <= 80) {
            setIsMobileNavTucked(false);
          }
        } else {
          setIsMobileNavTucked(false);
        }
        lastY = y;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTopInstant = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
  }, []);

  // Ensure browser never restores old scroll offsets across page changes
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Guarantee newly opened page always starts cleanly at y = 0 (desktop Lenis + mobile)
  useEffect(() => {
    scrollToTopInstant();
    const raf1 = requestAnimationFrame(() => {
      scrollToTopInstant();
    });
    const raf2 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTopInstant();
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [activePage, scrollToTopInstant]);

  // Cleanup any active transition timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimersRef.current.swap) window.clearTimeout(transitionTimersRef.current.swap);
      if (transitionTimersRef.current.finish)
        window.clearTimeout(transitionTimersRef.current.finish);
    };
  }, []);

  // Full-Screen Staggered Pixel-Curtain Page Transition (Clean URL History API)
  const navigateToPage = useCallback((nextPage: PageId, updateUrl = true) => {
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
      scrollToTopInstant();

      if (updateUrl && typeof window !== 'undefined') {
        const targetPath = getPagePath(nextPage);
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState(null, '', targetPath);
        }
      }

      requestAnimationFrame(() => {
        scrollToTopInstant();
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
    const onPopOrHash = () => {
      const target = parseLocationToPage(window.location.pathname, window.location.hash);
      if (target !== activePageRef.current) {
        navigateToPage(target, false);
      }
    };
    window.addEventListener('hashchange', onPopOrHash);
    window.addEventListener('popstate', onPopOrHash);
    return () => {
      window.removeEventListener('hashchange', onPopOrHash);
      window.removeEventListener('popstate', onPopOrHash);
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
    <div className="min-h-screen flex flex-col relative selection:bg-indigo-500/20 pb-24 md:pb-0">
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
          MORPHING FLOATING CAPSULE NAVIGATION BAR (Cody Brown Inspired)
         ================================================================= */}
      <header
        className={`vt-header cbd-header-outer ${isHeaderScrolled ? 'is-scrolled' : ''} ${
          isMobileNavTucked ? 'is-tucked' : ''
        }`}
      >
        <div className="cbd-header-inner">
          <div className="max-w-6xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigateToPage('beranda');
              }}
              data-cursor={ui.cursorHome}
              className="cbd-char-trigger inline-flex items-center font-display font-bold text-sm sm:text-base tracking-tight shrink-0"
            >
              <RollingChars text="Firas Maulana" />
            </a>

            {/* Primary Top Page Links (Desktop) with Per-Character Rolling Wave */}
            <nav aria-label={ui.navMainAria} className="hidden md:block">
              <ul className="flex items-center gap-0.5" role="list">
                {ROUTES.map((route) => {
                  const isActive = activePage === route.id;
                  const routeLabel = ui.routes[route.id].label;
                  return (
                    <li key={route.id}>
                      <a
                        href={route.path}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          navigateToPage(route.id);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`cbd-nav-link cbd-char-trigger px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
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
                        <span className="font-mono text-[10px] opacity-55">{route.code}</span>
                        <RollingChars text={routeLabel} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Cluster: Collapsing Live Clock + Language + Theme + Print */}
            <div className="flex items-center gap-1.5 sm:gap-2 no-print shrink-0">
              <div className="hidden xl:flex items-center cbd-header-meta-collapse mr-1 pr-2 border-r theme-border">
                <LiveLocalClock />
              </div>
              <LanguageToggle />
              <ThemeToggle />
              <Magnetic strength={0.18}>
                <a
                  href="/cv/CV-Firas-Maulana-Lasidi.pdf"
                  download="CV-Firas-Maulana-Lasidi.pdf"
                  aria-label={ui.printLabel}
                  title={ui.printLabel}
                  data-cursor={ui.cursorPrint}
                  className="kinetic-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold theme-surface hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <FileDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <KineticText text={ui.printLabel} className="hidden lg:inline-flex" />
                </a>
              </Magnetic>
            </div>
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
                  className="cbd-close-btn p-2.5 rounded-full border theme-elevated"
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
          INSET ROUNDED ATMOSPHERIC FOOTER (Cody Brown Inspired)
         ================================================================= */}
      <InsetAtmosphericFooter
        name={data.name}
        email={data.contact.email}
        whatsappUrl={data.contact.whatsappUrl}
        linkedinUrl={data.contact.linkedinUrl}
        phone={data.contact.phone}
        copiedField={copiedField}
        onCopy={handleCopy}
        onNavigate={navigateToPage}
        navLinks={ROUTES.map((r) => ({ id: r.id, label: ui.routes[r.id].label }))}
        copyText={{
          ...ui.footer,
          cursorWa: ui.cursorChatWa,
        }}
      />
    </div>
  );
};

export default App;
