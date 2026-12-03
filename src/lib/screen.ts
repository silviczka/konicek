/**
 * Which screen to show. It lives in the URL hash, so the browser's
 * back button (and the phone's back gesture) works between screens.
 */
export type Screen = "deck" | "matches" | "profile";

export const SCREEN_HASH: Record<Screen, string> = {
  deck: "#",
  matches: "#shody",
  profile: "#profil",
};

export function screenFromHash(hash: string): Screen {
  if (hash === SCREEN_HASH.matches) return "matches";
  if (hash === SCREEN_HASH.profile) return "profile";
  return "deck";
}
