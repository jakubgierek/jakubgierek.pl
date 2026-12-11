import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'selectedLanguage';
const LanguageContext = createContext(null);

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pl' || saved === 'en') return saved;
  } catch {
    // localStorage bywa niedostępny (np. tryb prywatny) — wtedy decyduje przeglądarka
  }
  const browser = (navigator.language || '').toLowerCase();
  return browser.startsWith('pl') ? 'pl' : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // bez zapisu — język i tak działa do końca wizyty
    }
  }, [lang]);

  // t({ pl: '...', en: '...' }) zwraca tekst w aktualnym języku; zwykły string zwraca bez zmian
  const t = useCallback(
    (value) => {
      if (value == null) return '';
      if (typeof value === 'string') return value;
      return value[lang] ?? value.pl ?? '';
    },
    [lang],
  );

  const ctx = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LanguageContext.Provider value={ctx}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang musi być użyty wewnątrz <LanguageProvider>');
  return ctx;
}
