import { describe, expect, it } from "vitest";
import {
  AGE_MAX,
  EMPTY_PROFILE,
  NAME_MAX_LENGTH,
  PROFILE_KEY,
  fitWithin,
  interestTags,
  loadProfile,
  parseAge,
  saveProfile,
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
  it("is empty when nothing is saved", () => {
    expect(loadProfile(fakeStorage())).toEqual(EMPTY_PROFILE);
  });

  it("returns what saveProfile saved", () => {
    const storage = fakeStorage();
    const profile = {
      name: "Koň",
      age: 30,
      bio: "Mám mrkev.",
      interests: "mrkev, kafe",
      photo,
    };
    expect(saveProfile(storage, profile)).toBe(true);
    expect(loadProfile(storage)).toEqual(profile);
  });

  it("drops a photo that is not an image data URL", () => {
    const storage = fakeStorage({ photo: "https://example.com/me.png" });
    expect(loadProfile(storage).photo).toBeNull();
  });

  it("cuts names that are too long and ignores wrong types", () => {
    const storage = fakeStorage({ name: "a".repeat(100), bio: 42, age: "?" });
    const profile = loadProfile(storage);
    expect(profile.name).toHaveLength(NAME_MAX_LENGTH);
    expect(profile.bio).toBe("");
    expect(profile.age).toBeNull();
  });

  it("is empty when the saved data is broken", () => {
    expect(loadProfile({ getItem: () => "{oops" })).toEqual(EMPTY_PROFILE);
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

describe("parseAge", () => {
  it.each([
    ["30", 30],
    [" 7 ", 7],
    ["29.6", 30],
    [42, 42],
    ["-5", 0],
    ["999", AGE_MAX],
    ["", null],
    ["   ", null],
    ["třicet", null],
    [null, null],
  ])("%j -> %j", (input, expected) => {
    expect(parseAge(input)).toBe(expected);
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

  it("is empty for empty text", () => {
    expect(interestTags("")).toEqual([]);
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
