import { describe, expect, it } from "vitest";
import { SCREEN_HASH, screenFromHash } from "./screen.ts";

describe("screenFromHash", () => {
  it("shows the matches for #shody", () => {
    expect(screenFromHash("#shody")).toBe("matches");
  });

  it("shows the profile for #profil", () => {
    expect(screenFromHash("#profil")).toBe("profile");
  });

  it.each(["", "#", "#neco-jineho"])("shows the deck for %j", (hash) => {
    expect(screenFromHash(hash)).toBe("deck");
  });

  it("round-trips every screen through its hash", () => {
    for (const [screen, hash] of Object.entries(SCREEN_HASH)) {
      expect(screenFromHash(hash)).toBe(screen);
    }
  });
});
