import { describe, expect, it } from "vitest";
import { STORAGE_KEY, loadState, saveState } from "./storage.ts";
import { INITIAL_STATE } from "./swipe.ts";

const knownIds = ["bara", "pepik", "max"];

function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("loadState", () => {
  it("starts fresh when nothing is saved", () => {
    expect(loadState(fakeStorage(), knownIds)).toEqual(INITIAL_STATE);
  });

  it("returns what saveState saved", () => {
    const storage = fakeStorage();
    const state = { seenIds: ["bara", "pepik"], matchIds: ["bara"] };
    saveState(storage, state);
    expect(loadState(storage, knownIds)).toEqual(state);
  });

  it("starts fresh when the saved data is not JSON", () => {
    const storage = fakeStorage({ [STORAGE_KEY]: "{oops" });
    expect(loadState(storage, knownIds)).toEqual(INITIAL_STATE);
  });

  it("starts fresh when the saved data has the wrong shape", () => {
    const storage = fakeStorage({ [STORAGE_KEY]: "42" });
    expect(loadState(storage, knownIds)).toEqual(INITIAL_STATE);
  });

  it("drops unknown ids, non-strings and duplicates", () => {
    const saved = { seenIds: ["bara", "ghost", 7, "bara"], matchIds: "bara" };
    const storage = fakeStorage({ [STORAGE_KEY]: JSON.stringify(saved) });
    expect(loadState(storage, knownIds)).toEqual({
      seenIds: ["bara"],
      matchIds: [],
    });
  });

  it("survives storage that throws", () => {
    const storage = {
      getItem: () => {
        throw new Error("blocked");
      },
    };
    expect(loadState(storage, knownIds)).toEqual(INITIAL_STATE);
  });
});

describe("saveState", () => {
  it("does not crash when storage is full", () => {
    const storage = {
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(() => saveState(storage, INITIAL_STATE)).not.toThrow();
  });
});
