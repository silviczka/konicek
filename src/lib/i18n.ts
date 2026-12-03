import { HORSE_TEXTS_EN } from "./horses.en.ts";
import type { Horse } from "./horses.ts";

export type Language = "cs" | "en";

export const LANGUAGE_KEY = "konicek:lang";

const LOCALES: Record<Language, string> = { cs: "cs-CZ", en: "en-GB" };

function isLanguage(value: unknown): value is Language {
  return value === "cs" || value === "en";
}

/**
 * Saved choice first, then the browser's languages (Czech and Slovak read
 * Czech, English reads English), Czech otherwise: it's a Czech app at heart.
 */
export function loadLanguage(
  storage: Pick<Storage, "getItem">,
  browserLanguages: readonly string[],
): Language {
  try {
    const saved = storage.getItem(LANGUAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // Storage blocked: fall through to the browser's preference.
  }
  for (const tag of browserLanguages) {
    const base = tag.toLowerCase().split("-")[0];
    if (base === "cs" || base === "sk") return "cs";
    if (base === "en") return "en";
  }
  return "cs";
}

export function saveLanguage(
  storage: Pick<Storage, "setItem">,
  language: Language,
): void {
  try {
    storage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Not saved, but the switch still works for this visit.
  }
}

const numberFormats = {
  cs: new Intl.NumberFormat(LOCALES.cs, { maximumFractionDigits: 1 }),
  en: new Intl.NumberFormat(LOCALES.en, { maximumFractionDigits: 1 }),
};

/** 3200 -> "3 200" (cs) or "3,200" (en). */
export function formatNumber(value: number, language: Language): string {
  return numberFormats[language].format(value);
}

/** Swaps in a horse's translated name, breed, bio and interests (data is Czech). */
export function localizeHorses<T extends Horse>(
  horses: T[],
  language: Language,
): T[] {
  if (language === "cs") return horses;
  return horses.map((horse) => ({ ...horse, ...HORSE_TEXTS_EN[horse.id] }));
}
