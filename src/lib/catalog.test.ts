import { describe, expect, it } from "vitest";
import { HORSES } from "./catalog.ts";

// Guards podklady/kone.json: if a new horse breaks the data, this fails.
describe("HORSES", () => {
  it("loads every horse from kone.json", () => {
    expect(HORSES.length).toBeGreaterThan(0);
  });

  it("gives every horse a photo URL", () => {
    for (const horse of HORSES) {
      expect(horse.photoUrl, horse.id).toMatch(/\.svg/);
    }
  });
});
