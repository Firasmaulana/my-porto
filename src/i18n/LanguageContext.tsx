import React, { createContext, useContext, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

export type Language = 'id' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'id',
  setLang: () => {},
  toggleLang: () => {},
});

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'id';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'id' ? 'en' : 'id'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export const LanguageToggle: React.FC = () => {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      data-cursor={lang === 'id' ? 'English' : 'Indonesia'}
      aria-label={
        lang === 'id' ? 'Ubah bahasa ke Bahasa Inggris' : 'Switch language to Indonesian'
      }
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-surface hover:opacity-85 transition-opacity text-xs font-mono font-semibold"
    >
      <Globe className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
      <span>{lang === 'id' ? 'EN' : 'ID'}</span>
    </button>
  );
};
