import { describe, expect, it } from "vitest";
import rawHorses from "../../podklady/kone.json";
import { HORSE_TEXTS_EN } from "./horses.en.ts";
import { parseHorses } from "./horses.ts";
import {
  LANGUAGE_KEY,
  formatNumber,
  loadLanguage,
  localizeHorses,
  saveLanguage,
} from "./i18n.ts";

const horses = parseHorses(rawHorses);

function fakeStorage(saved?: string) {
  const data = new Map(saved ? [[LANGUAGE_KEY, saved]] : []);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("loadLanguage", () => {
  it("prefers the saved choice", () => {
    expect(loadLanguage(fakeStorage("en"), ["cs-CZ"])).toBe("en");
  });

  it("ignores a saved value that is not a language", () => {
    expect(loadLanguage(fakeStorage("klingon"), ["en-US"])).toBe("en");
  });

  it.each([
    [["cs-CZ", "en"], "cs"],
    [["sk"], "cs"],
    [["en-US", "cs"], "en"],
    [["de-DE", "en-GB"], "en"],
    [["de-DE"], "cs"],
    [[], "cs"],
  ])("reads browser languages %j as %s", (browser, expected) => {
    expect(loadLanguage(fakeStorage(), browser)).toBe(expected);
  });

  it("returns what saveLanguage saved", () => {
    const storage = fakeStorage();
    saveLanguage(storage, "en");
    expect(loadLanguage(storage, ["cs"])).toBe("en");
  });
});

describe("formatNumber", () => {
  it("uses each language's separators", () => {
    expect(formatNumber(3200, "cs")).toBe("3 200");
    expect(formatNumber(0.5, "cs")).toBe("0,5");
    expect(formatNumber(3200, "en")).toBe("3,200");
    expect(formatNumber(0.5, "en")).toBe("0.5");
  });
});

describe("English horse profiles", () => {
  it("exist for every horse in kone.json, and only for those", () => {
    expect(Object.keys(HORSE_TEXTS_EN).sort()).toEqual(
      horses.map((horse) => horse.id).sort(),
    );
  });

  it("have the same number of interests as the Czech ones", () => {
    for (const horse of horses) {
      expect(HORSE_TEXTS_EN[horse.id]?.interests, horse.id).toHaveLength(
        horse.interests.length,
      );
    }
  });
});

describe("localizeHorses", () => {
  it("keeps the Czech data as is", () => {
    expect(localizeHorses(horses, "cs")).toBe(horses);
  });

  it("swaps in English texts but keeps the facts", () => {
    const [bara] = localizeHorses(horses, "en");
    expect(bara).toMatchObject({
      id: "bara",
      name: "Bonnie",
      age: 6,
      likesYou: true,
      photo: "kone/bara.svg",
    });
  });
});
