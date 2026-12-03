// `?inline` makes Vite embed the picture as a data: URL, the same format as uploaded photos.
import photo from "../assets/profil-kun.png?inline";
import type { Profile } from "./profile.ts";

/** The profile you start with before changing anything: Koň / Hoarse, drawn in Paint. */
export const DEFAULT_PROFILE: Profile = {
  name: { cs: "Koň", en: "Hoarse" },
  age: { cs: "o 2 míň než ty", en: "2 years less than you" },
  bio: { cs: "", en: "" },
  interests: { cs: "", en: "" },
  photo,
};
