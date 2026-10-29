import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

type StoredTheme = 'light' | 'dark' | null;

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme(): StoredTheme {
  try {
    const val = localStorage.getItem('color-scheme');
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // Ignore storage errors
  }
  return null;
}

export const ThemeToggle: React.FC = () => {
  const [stored, setStored] = useState<StoredTheme>(() => getStoredTheme());
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(() => getSystemTheme());

  const resolvedTheme: 'light' | 'dark' = stored ?? systemTheme;

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      // Per dark-mode-toggle guide: DO NOT remove stored value when system changes to match it!
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handleMediaChange);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const nextVal = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setStored(nextVal);
        const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
        if (meta) {
          meta.content = nextVal ?? 'light dark';
        }
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mql.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleToggle = () => {
    const currentSys = getSystemTheme();
    const currentRendered = stored ?? currentSys;
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';

    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

    // Check divergence ONLY at storage time
    if (target === currentSys) {
      // Target matches current system preference -> remove stored value so it follows system again
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore
      }
      setStored(null);
      if (meta) meta.content = 'light dark';
    } else {
      // Target differs from current system preference -> store literally
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore
      }
      setStored(target);
      if (meta) meta.content = target;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border theme-surface hover:opacity-90 transition-opacity text-xs font-mono"
    >
      {resolvedTheme === 'dark' ? (
        <>
          <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <span>Mode Terang</span>
          <span className="visually-hidden"> (Saat ini tema gelap{stored ? ', disematkan' : ', mengikuti sistem'})</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-sky-600" aria-hidden="true" />
          <span>Mode Gelap</span>
          <span className="visually-hidden"> (Saat ini tema terang{stored ? ', disematkan' : ', mengikuti sistem'})</span>
        </>
      )}
    </button>
  );
};

