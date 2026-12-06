"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_LANGUAGE, getLanguage } from "@/lib/languages";
import { translate, type TranslationKey } from "@/lib/translations";

const STORAGE_KEY = "yugiai:lang";

const LanguageContext = createContext<{ lang: string; ready: boolean; setLang: (code: string) => void }>({
  lang: DEFAULT_LANGUAGE,
  ready: false,
  setLang: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

// Page text in the chosen language; English until the saved language has loaded
export function useT() {
  const { lang } = useLanguage();
  return (key: TranslationKey, vars?: Record<string, string | number>) => translate(lang, key, vars);
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState(DEFAULT_LANGUAGE);
  // False until the saved choice has been read, so a ruling from a ?q= link isn't requested in English first
  const [ready, setReady] = useState(false);

  // Read after mount so the server and first client render both start with English
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (getLanguage(saved)) setLangState(saved as string);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (code: string) => {
    if (!getLanguage(code)) return;
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {}
  };

  return <LanguageContext.Provider value={{ lang, ready, setLang }}>{children}</LanguageContext.Provider>;
}
