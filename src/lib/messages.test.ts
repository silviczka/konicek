import { describe, expect, it } from "vitest";
import { MESSAGES } from "./messages.ts";

const { cs, en } = MESSAGES;

describe("card.distance", () => {
  it("shows meters under one kilometer", () => {
    expect(cs.card.distance(0.2)).toBe("200 m od tebe");
    expect(en.card.distance(0.2)).toBe("200 m away");
  });

  it("shows kilometers with local separators", () => {
    expect(cs.card.distance(1840)).toBe("1 840 km od tebe");
    expect(en.card.distance(1840)).toBe("1,840 km away");
  });

  it("has a joke for horses right next door", () => {
    expect(cs.card.distance(0)).toBe("hned za plotem");
    expect(en.card.distance(0)).toBe("just over the fence");
  });
});

describe("outOfHorses.withMatches", () => {
  it.each([
    [1, "1 shodu", "1 match"],
    [3, "3 shody", "3 matches"],
    [5, "5 shod", "5 matches"],
  ])("pluralizes %i", (count, czech, english) => {
    expect(cs.outOfHorses.withMatches(count)).toContain(czech);
    expect(en.outOfHorses.withMatches(count)).toContain(english);
  });
});

describe("switchLanguage", () => {
  it("each language offers the other one", () => {
    expect(cs.switchLanguage.to).toBe("en");
    expect(en.switchLanguage.to).toBe("cs");
  });
});
