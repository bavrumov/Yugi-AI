"use client";

import { useEffect, useRef, useState } from "react";
import type { FlagComponent } from "country-flag-icons/react/3x2";
import { BR, CN, DE, ES, FR, GB, IT, JP, KR, PT, RU, US, VN } from "country-flag-icons/react/3x2";
import { LANGUAGES, getLanguage, type Language } from "@/lib/languages";
import { useLanguage } from "./LanguageProvider";

const RECT_FLAGS: Record<string, FlagComponent> = {
  BR, CN, DE, ES, FR, GB, IT, JP, KR, PT, RU, US, VN,
};

function SingleFlag({ country }: { country: string }) {
  const Flag = RECT_FLAGS[country];
  return <Flag className="w-full h-full" preserveAspectRatio="none" aria-hidden="true" />;
}

// One flag, or two cut along the diagonal (top-left / bottom-right)
function Flag({ language, className, showCode = false }: { language: Language; className: string; showCode?: boolean }) {
  const [first, second] = language.flags;
  return (
    <span className={`relative inline-block overflow-hidden shrink-0 rounded-[3px] ${className}`}>
      {second ? (
        <>
          <span className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}>
            <SingleFlag country={first} />
          </span>
          <span className="absolute inset-0" style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}>
            <SingleFlag country={second} />
          </span>
        </>
      ) : (
        <SingleFlag country={first} />
      )}
      {showCode && (
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold leading-none text-white uppercase [text-shadow:0_0_3px_rgba(0,0,0,0.9),0_0_2px_rgba(0,0,0,0.9)]">
        {language.code}
      </span>
      )}
    </span>
  );
}

export default function LanguagePicker() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = getLanguage(lang) ?? LANGUAGES[0];
  const size = "w-8 h-6";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center p-2 rounded-md bg-gray-200 dark:bg-gray-800"
        aria-label={`Answer language: ${current.name}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={`Answer language: ${current.name}`}
      >
        <Flag language={current} className={size} showCode />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Answer language"
          className="absolute right-0 mt-2 w-[8.5rem] max-h-[70vh] overflow-y-auto rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/10 dark:ring-white/10 py-1"
        >
          {LANGUAGES.map((language) => (
            <li key={language.code} role="option" aria-selected={language.code === lang}>
              <button
                type="button"
                onClick={() => {
                  setLang(language.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-2 text-left text-sm text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                  language.code === lang ? "font-semibold bg-gray-50 dark:bg-gray-700/50" : ""
                }`}
              >
                <Flag language={language} className={size} />
                <span>{language.native}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
