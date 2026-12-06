"use client";

import { useT } from "./LanguageProvider";
import type { TranslationKey } from "@/lib/translations";

// For server components, which can't call the useT hook
export default function T({ k }: { k: TranslationKey }) {
  const t = useT();
  return <>{t(k)}</>;
}
