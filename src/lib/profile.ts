/** Your own profile. It never leaves the browser: no backend, no login. */
export type Profile = {
  name: string;
  age: number | null;
  bio: string;
  /** Raw text as typed, comma separated; see `interestTags`. */
  interests: string;
  /** A small image as a data: URL, or null when there is no photo yet. */
  photo: string | null;
};

export const PROFILE_KEY = "konicek:profile";
export const EMPTY_PROFILE: Profile = {
  name: "",
  age: null,
  bio: "",
  interests: "",
  photo: null,
};

export const NAME_MAX_LENGTH = 40;
export const BIO_MAX_LENGTH = 160;
export const INTERESTS_MAX_LENGTH = 80;
export const MAX_INTERESTS = 3;
export const AGE_MAX = 150;
/** Longest side of the stored photo, in px. Keeps it far below localStorage limits. */
export const PHOTO_MAX_SIZE = 512;

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

/** Whole years from 0 to AGE_MAX, or null for empty or nonsense input. */
export function parseAge(value: unknown): number | null {
  const age = typeof value === "string" ? Number(value.trim()) : value;
  if (typeof age !== "number" || !Number.isFinite(age)) return null;
  if (typeof value === "string" && value.trim() === "") return null;
  return Math.min(AGE_MAX, Math.max(0, Math.round(age)));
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

export function loadProfile(storage: Pick<Storage, "getItem">): Profile {
  try {
    const raw = storage.getItem(PROFILE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return EMPTY_PROFILE;
    const { name, age, bio, interests, photo } = data as Record<
      string,
      unknown
    >;
    return {
      name: text(name, NAME_MAX_LENGTH),
      age: parseAge(age),
      bio: text(bio, BIO_MAX_LENGTH),
      interests: text(interests, INTERESTS_MAX_LENGTH),
      photo:
        typeof photo === "string" && photo.startsWith("data:image/")
          ? photo
          : null,
    };
  } catch {
    return EMPTY_PROFILE;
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
