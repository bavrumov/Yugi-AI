// Shared by the picker (client) and the ruling pipeline (server). The server only accepts codes from
// this list, so a made-up `lang` in a request can't put text into the system prompt.
export interface Language {
  code: string; // shown on the flag, and sent as `lang`
  name: string; // English name, used in the prompt
  native: string; // shown in the picker
  flags: [string] | [string, string]; // country codes; two means a half and half flag
}

export const DEFAULT_LANGUAGE = "en";

export const LANGUAGES: Language[] = [
  { code: "en", name: "English", native: "English", flags: ["GB", "US"] },
  { code: "ja", name: "Japanese", native: "日本語", flags: ["JP"] },
  { code: "zh", name: "Simplified Chinese", native: "简体中文", flags: ["CN"] },
  { code: "ko", name: "Korean", native: "한국어", flags: ["KR"] },
  { code: "es", name: "Spanish", native: "Español", flags: ["ES"] },
  { code: "pt", name: "Portuguese", native: "Português", flags: ["BR", "PT"] },
  { code: "ru", name: "Russian", native: "Русский", flags: ["RU"] },
  { code: "it", name: "Italian", native: "Italiano", flags: ["IT"] },
  { code: "de", name: "German", native: "Deutsch", flags: ["DE"] },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", flags: ["VN"] },
  { code: "fr", name: "French", native: "Français", flags: ["FR"] },
];

export function getLanguage(code: unknown): Language | undefined {
  return LANGUAGES.find((language) => language.code === code);
}

// English (the default) adds nothing to the prompt. Unknown codes are treated as English.
export function languageInstruction(code: unknown): string {
  const language = getLanguage(code);
  if (!language || language.code === DEFAULT_LANGUAGE) return "";
  return `LANGUAGE: Write the RULING and EXPLANATION in ${language.name}. Keep card names and card text in English exactly as given.`;
}
