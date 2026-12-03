import { describe, expect, it } from "vitest";
import { DEFAULT_PROFILE } from "./profile.default.ts";
import {
  EMPTY_PROFILE,
  MAX_LENGTH,
  PROFILE_KEY,
  fitWithin,
  interestTags,
  loadProfile,
  saveProfile,
  textIn,
} from "./profile.ts";

function fakeStorage(saved?: unknown) {
  const data = new Map<string, string>();
  if (saved !== undefined) data.set(PROFILE_KEY, JSON.stringify(saved));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

const photo = "data:image/jpeg;base64,AAAA";

describe("loadProfile", () => {
  it("uses the fallback when nothing is saved", () => {
    expect(loadProfile(fakeStorage(), DEFAULT_PROFILE)).toBe(DEFAULT_PROFILE);
  });

  it("returns what saveProfile saved", () => {
    const storage = fakeStorage();
    const profile = {
      name: { cs: "Koň", en: "Hoarse" },
      age: { cs: "o 2 míň než ty", en: "2 years less than you" },
      bio: { cs: "Mám mrkev.", en: "" },
      interests: { cs: "mrkev, kafe", en: "carrots" },
      photo,
    };
    expect(saveProfile(storage, profile)).toBe(true);
    expect(loadProfile(storage, EMPTY_PROFILE)).toEqual(profile);
  });

  it("keeps a removed photo removed instead of bringing back the default", () => {
    const storage = fakeStorage();
    saveProfile(storage, { ...DEFAULT_PROFILE, photo: null });
    expect(loadProfile(storage, DEFAULT_PROFILE).photo).toBeNull();
  });

  it("drops a photo that is not an image data URL", () => {
    const storage = fakeStorage({ photo: "https://example.com/me.png" });
    expect(loadProfile(storage, EMPTY_PROFILE).photo).toBeNull();
  });

  it("cuts texts that are too long and ignores wrong types", () => {
    const storage = fakeStorage({
      name: { cs: "a".repeat(100), en: 42 },
      age: "old format",
    });
    const profile = loadProfile(storage, EMPTY_PROFILE);
    expect(profile.name.cs).toHaveLength(MAX_LENGTH.name);
    expect(profile.name.en).toBe("");
    expect(profile.age).toEqual({ cs: "", en: "" });
  });

  it("uses the fallback when the saved data is broken", () => {
    expect(loadProfile({ getItem: () => "{oops" }, DEFAULT_PROFILE)).toBe(
      DEFAULT_PROFILE,
    );
  });
});

describe("saveProfile", () => {
  it("reports failure when storage is full", () => {
    const storage = {
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(saveProfile(storage, EMPTY_PROFILE)).toBe(false);
  });
});

describe("textIn", () => {
  it("picks the text in the asked language", () => {
    expect(textIn({ cs: "Koň", en: "Hoarse" }, "en")).toBe("Hoarse");
  });

  it("falls back to the other language when empty", () => {
    expect(textIn({ cs: "Koň", en: " " }, "en")).toBe("Koň");
    expect(textIn({ cs: "", en: "Hoarse" }, "cs")).toBe("Hoarse");
  });
});

describe("DEFAULT_PROFILE", () => {
  it("is Koň / Hoarse with the Paint picture embedded", () => {
    expect(DEFAULT_PROFILE.name).toEqual({ cs: "Koň", en: "Hoarse" });
    expect(DEFAULT_PROFILE.photo).toMatch(/^data:image\/png;base64,/);
  });
});

describe("interestTags", () => {
  it("splits on commas and trims", () => {
    expect(interestTags(" mrkev ,kafe")).toEqual(["mrkev", "kafe"]);
  });

  it("skips empty parts and duplicates, ignoring case", () => {
    expect(interestTags("mrkev,, Mrkev ,kafe")).toEqual(["mrkev", "kafe"]);
  });

  it("keeps at most three", () => {
    expect(interestTags("a, b, c, d")).toEqual(["a", "b", "c"]);
  });
});

describe("fitWithin", () => {
  it("shrinks the longer side to the limit, keeping the ratio", () => {
    expect(fitWithin(1000, 2000, 512)).toEqual({ width: 256, height: 512 });
    expect(fitWithin(2000, 1000, 512)).toEqual({ width: 512, height: 256 });
  });

  it("never enlarges small images", () => {
    expect(fitWithin(300, 200, 512)).toEqual({ width: 300, height: 200 });
  });

  it("never returns zero for very thin images", () => {
    expect(fitWithin(10000, 1, 512)).toEqual({ width: 512, height: 1 });
  });
});
