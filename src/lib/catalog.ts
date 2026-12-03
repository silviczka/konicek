import rawHorses from "../../podklady/kone.json";
import { parseHorses, type Horse } from "./horses.ts";

export type HorseWithPhoto = Horse & { photoUrl: string };

// Vite turns every horse SVG into a URL, keyed by its path relative to this file.
const photoUrls = import.meta.glob<string>("../../podklady/kone/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

/** All horses from podklady/kone.json, validated, with a ready-to-use photo URL. */
export const HORSES: HorseWithPhoto[] = parseHorses(rawHorses).map((horse) => {
  const photoUrl = photoUrls[`../../podklady/${horse.photo}`];
  if (!photoUrl) throw new Error(`Missing photo podklady/${horse.photo}`);
  return { ...horse, photoUrl };
});
