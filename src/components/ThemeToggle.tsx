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

    if (target === currentSys) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore
      }
      setStored(null);
      if (meta) meta.content = 'light dark';
    } else {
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
      data-cursor="Tema"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-surface hover:opacity-85 transition-opacity text-xs font-semibold"
    >
      {resolvedTheme === 'dark' ? (
        <>
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Terang</span>
          <span className="visually-hidden"> (Saat ini tema gelap{stored ? ', disematkan' : ', mengikuti sistem'})</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Gelap</span>
          <span className="visually-hidden"> (Saat ini tema terang{stored ? ', disematkan' : ', mengikuti sistem'})</span>
        </>
      )}
    </button>
  );
};
