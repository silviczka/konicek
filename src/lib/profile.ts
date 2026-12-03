import type { Language } from "./i18n.ts";

/** A text you write once per language; an empty one falls back to the other. */
export type LocalizedText = Record<Language, string>;

/** Your own profile. It never leaves the browser: no backend, no login. */
export type Profile = {
  name: LocalizedText;
  /** Free text, so it can be a joke ("o 2 míň než ty"). */
  age: LocalizedText;
  bio: LocalizedText;
  /** Raw text as typed, comma separated; see `interestTags`. */
  interests: LocalizedText;
  /** A small image as a data: URL, or null when there is no photo. */
  photo: string | null;
};

export type ProfileTextField = Exclude<keyof Profile, "photo">;

// v2: texts became per-language objects; older saved profiles are ignored.
export const PROFILE_KEY = "konicek:profile:v2";

const EMPTY_TEXT: LocalizedText = { cs: "", en: "" };
export const EMPTY_PROFILE: Profile = {
  name: EMPTY_TEXT,
  age: EMPTY_TEXT,
  bio: EMPTY_TEXT,
  interests: EMPTY_TEXT,
  photo: null,
};

export const MAX_LENGTH: Record<ProfileTextField, number> = {
  name: 40,
  age: 30,
  bio: 160,
  interests: 80,
};
export const MAX_INTERESTS = 3;
/** Longest side of a stored photo, in px. Keeps it far below localStorage limits. */
export const PHOTO_MAX_SIZE = 512;

const OTHER: Record<Language, Language> = { cs: "en", en: "cs" };

/** The text in `language`, or the other language's when that one is empty. */
export function textIn(text: LocalizedText, language: Language): string {
  return text[language].trim() || text[OTHER[language]].trim();
}

/** "mrkev, kafe,, Mrkev , jízda, x" -> ["mrkev", "kafe", "jízda"] */
export function interestTags(interests: string): string[] {
  const tags: string[] = [];
  for (const part of interests.split(",")) {
    const tag = part.trim();
    const isDuplicate = tags.some((t) => t.toLowerCase() === tag.toLowerCase());
    if (tag && !isDuplicate) tags.push(tag);
    if (tags.length === MAX_INTERESTS) break;
  }
  return tags;
}

function localizedText(value: unknown, maxLength: number): LocalizedText {
  const data = (typeof value === "object" && value) || {};
  const pick = (v: unknown) =>
    typeof v === "string" ? v.slice(0, maxLength) : "";
  return {
    cs: pick((data as Record<string, unknown>).cs),
    en: pick((data as Record<string, unknown>).en),
  };
}

/** Reads the saved profile; `fallback` is used when nothing (valid) is saved. */
export function loadProfile(
  storage: Pick<Storage, "getItem">,
  fallback: Profile,
): Profile {
  try {
    const raw = storage.getItem(PROFILE_KEY);
    if (!raw) return fallback;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return fallback;
    const saved = data as Record<string, unknown>;
    return {
      name: localizedText(saved.name, MAX_LENGTH.name),
      age: localizedText(saved.age, MAX_LENGTH.age),
      bio: localizedText(saved.bio, MAX_LENGTH.bio),
      interests: localizedText(saved.interests, MAX_LENGTH.interests),
      photo:
        typeof saved.photo === "string" && saved.photo.startsWith("data:image/")
          ? saved.photo
          : null,
    };
  } catch {
    return fallback;
  }
}

/** Returns false when the browser refuses to store it (e.g. storage is full). */
export function saveProfile(
  storage: Pick<Storage, "setItem">,
  profile: Profile,
): boolean {
  try {
    storage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}

/** Scales width × height down (never up) so the longer side fits `max`. */
export function fitWithin(
  width: number,
  height: number,
  max: number,
): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
