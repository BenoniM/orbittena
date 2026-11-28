import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LANGUAGES, translations, type Copy, type Lang } from "@/lib/i18n-data";

export { LANGUAGES, type Copy, type Lang };

const STORAGE_KEY = "orbit_lang";

type I18nContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: Copy;
};

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "am" || saved === "om" || saved === "ti") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}