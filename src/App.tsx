import React, { useState, useRef, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import { Printer, X } from 'lucide-react';
import { portfolioData, ProjectDetail } from './data/portfolio';
import { ThemeToggle } from './components/ThemeToggle';
import {
  CustomCursor,
  Magnetic,
  KineticText,
  prefersReducedMotion,
} from './components/MotionPrimitives';
import { FloatingMinimap } from './components/FloatingMinimap';
import { PageId, ROUTES, parseHashToPage } from './pages/types';
import { HomePage } from './pages/HomePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AcademicPage } from './pages/AcademicPage';
import { SkillsPage } from './pages/SkillsPage';

type StartViewTransitionFn = (
  callbackOrOptions: (() => void) | { update: () => void; types?: string[] }
) => { ready: Promise<void>; finished: Promise<void> };

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'beranda'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const activePageRef = useRef<PageId>(activePage);
  activePageRef.current = activePage;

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

  // Update <title> on page change for accessibility
  useEffect(() => {
    const meta = ROUTES.find((r) => r.id === activePage) ?? ROUTES[0];
    document.title = meta.pageTitle;
  }, [activePage]);

  // Directional Navigation Transition between pages (directional-navigation-transitions guide)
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

    const performUpdate = () => {
      flushSync(() => {
        setActivePage(nextPage);
        setLiveAnnouncement(`Berpindah ke halaman ${nextMeta.label}.`);
      });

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

    const startVT = (document as unknown as { startViewTransition?: StartViewTransitionFn })
      .startViewTransition;
    if (typeof startVT === 'function' && !prefersReducedMotion()) {
      try {
        const transition = startVT.call(document, {
          update: performUpdate,
          types: [direction],
        });
        transition.ready.catch(() => {});
      } catch {
        // Fallback if browser supports startViewTransition(cb) but not options object
        const transition = startVT.call(document, performUpdate);
        transition.ready.catch(() => {});
      }
    } else {
      performUpdate();
    }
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
    setSelectedProject(project);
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
      setLiveAnnouncement(`${label} berhasil disalin ke papan klip.`);
      setTimeout(() => {
        setCopiedField(null);
      }, 2500);
    } catch {
      setLiveAnnouncement(`Gagal menyalin ${label}.`);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-indigo-500/20 pb-20">
      {/* Tactile Magnetic Cursor Follower (Desktop fine pointer only) */}
      <CustomCursor />

      {/* Top Scroll Progress Indicator */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Centralized Polite Live Region */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Skip Link */}
      <a href="#page-heading" className="skip-link visually-hidden">
        Lewati ke konten utama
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
            data-cursor="Beranda"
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
          <nav aria-label="Utama" className="hidden md:block">
            <ul className="flex items-center gap-1" role="list">
              {ROUTES.map((route) => {
                const isActive = activePage === route.id;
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
                      <KineticText text={route.label} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 no-print shrink-0">
            <ThemeToggle />
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={() => window.print()}
                data-cursor="Cetak"
                className="kinetic-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold theme-surface hover:opacity-90 transition-opacity"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <KineticText text="Cetak" className="hidden sm:inline-flex" />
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
            onNavigate={navigateToPage}
            onInspectProject={openProjectModal}
            copiedField={copiedField}
            onCopy={handleCopy}
          />
        )}

        {activePage === 'pengalaman' && (
          <ExperiencePage
            onNavigate={navigateToPage}
            runScopedTransition={runScopedTransition}
          />
        )}

        {activePage === 'proyek' && (
          <ProjectsPage
            onNavigate={navigateToPage}
            onInspectProject={openProjectModal}
          />
        )}

        {activePage === 'akademik' && (
          <AcademicPage
            onNavigate={navigateToPage}
            runScopedTransition={runScopedTransition}
          />
        )}

        {activePage === 'keahlian' && (
          <SkillsPage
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
                  aria-label="Tutup dialog spesifikasi"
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

              <div className="space-y-2">
                <h3
                  className="font-mono text-xs uppercase tracking-wider font-bold"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  Spesifikasi Perangkat Keras &amp; Modul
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
                  OUTPUT &amp; VALIDASI:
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
                  Tutup Spesifikasi
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>

      {/* =================================================================
          CLEAN COMPACT FOOTER
         ================================================================= */}
      <footer className="border-t theme-border theme-surface mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs theme-text-muted">
          <p className="font-medium">
            © {new Date().getFullYear()} {portfolioData.name}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono">
            <a href={`mailto:${portfolioData.contact.email}`} className="hover:underline">
              {portfolioData.contact.email}
            </a>
            <span>·</span>
            <a
              href={portfolioData.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Chat WA ↗"
              className="hover:underline"
            >
              WhatsApp {portfolioData.contact.phone}
            </a>
            <span>·</span>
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
