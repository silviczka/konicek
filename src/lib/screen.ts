/**
 * Which screen to show. It lives in the URL hash, so the browser's
 * back button (and the phone's back gesture) works between screens.
 */
export type Screen = "deck" | "matches";

export const SCREEN_HASH: Record<Screen, string> = {
  deck: "#",
  matches: "#shody",
};

export function screenFromHash(hash: string): Screen {
  return hash === SCREEN_HASH.matches ? "matches" : "deck";
}
