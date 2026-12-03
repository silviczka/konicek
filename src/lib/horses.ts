export type Horse = {
  id: string;
  name: string;
  age: number;
  breed: string;
  distanceKm: number;
  likesYou: boolean;
  bio: string;
  interests: string[];
  /** Path relative to `podklady/`, always `kone/<id>.svg`. */
  photo: string;
};

const ID_PATTERN = /^[a-z0-9-]+$/;

function fail(index: number, message: string): never {
  throw new Error(`kone.json, horse #${index}: ${message}`);
}

function parseHorse(value: unknown, index: number): Horse {
  if (typeof value !== "object" || value === null) fail(index, "not an object");
  const h = value as Record<string, unknown>;

  const isText = (v: unknown) => typeof v === "string" && v.trim() !== "";
  const isNumber = (v: unknown) =>
    typeof v === "number" && Number.isFinite(v) && v >= 0;

  if (typeof h.id !== "string" || !ID_PATTERN.test(h.id))
    fail(index, "id must be lowercase a-z, 0-9 or '-'");
  for (const key of ["name", "breed", "bio"] as const)
    if (!isText(h[key])) fail(index, `${key} must be a non-empty string`);
  for (const key of ["age", "distanceKm"] as const)
    if (!isNumber(h[key])) fail(index, `${key} must be a number >= 0`);
  if (typeof h.likesYou !== "boolean")
    fail(index, "likesYou must be true or false");
  if (
    !Array.isArray(h.interests) ||
    h.interests.length === 0 ||
    !h.interests.every(isText)
  )
    fail(index, "interests must be a non-empty list of strings");
  if (h.photo !== `kone/${h.id}.svg`)
    fail(index, `photo must be "kone/${h.id}.svg"`);

  return h as Horse;
}

/** Validates raw horse data (e.g. kone.json) and returns typed horses. */
export function parseHorses(data: unknown): Horse[] {
  if (!Array.isArray(data)) throw new Error("kone.json must be a list");
  const horses = data.map(parseHorse);
  const seen = new Set<string>();
  horses.forEach((horse, index) => {
    if (seen.has(horse.id)) fail(index, `duplicate id "${horse.id}"`);
    seen.add(horse.id);
  });
  return horses;
}

const numberFormat = new Intl.NumberFormat("cs-CZ", {
  maximumFractionDigits: 1,
});

/** Czech number formatting: 3200 -> "3 200", 0.5 -> "0,5". */
export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

/** Human distance for the card: 0.2 -> "200 m od tebe", 3 -> "3 km od tebe". */
export function formatDistance(km: number): string {
  if (km < 0.05) return "hned za plotem";
  if (km < 1) return `${Math.round(km * 1000)} m od tebe`;
  return `${formatNumber(km)} km od tebe`;
}
