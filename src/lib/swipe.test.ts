import { describe, expect, it } from "vitest";
import {
  INITIAL_STATE,
  decide,
  matchedHorses,
  remainingHorses,
  restart,
  swipeDecision,
} from "./swipe.ts";

const bara = { id: "bara", likesYou: true };
const pepik = { id: "pepik", likesYou: false };
const horses = [bara, pepik];

describe("decide", () => {
  it("is a match when you like a horse that likes you", () => {
    const { state, isMatch } = decide(INITIAL_STATE, bara, "like");
    expect(isMatch).toBe(true);
    expect(state).toEqual({ seenIds: ["bara"], matchIds: ["bara"] });
  });

  it("is not a match when the horse doesn't like you back", () => {
    const { state, isMatch } = decide(INITIAL_STATE, pepik, "like");
    expect(isMatch).toBe(false);
    expect(state).toEqual({ seenIds: ["pepik"], matchIds: [] });
  });

  it("is never a match when you say no", () => {
    const { state, isMatch } = decide(INITIAL_STATE, bara, "nope");
    expect(isMatch).toBe(false);
    expect(state.matchIds).toEqual([]);
  });

  it("does not duplicate ids when deciding about a horse twice", () => {
    const first = decide(INITIAL_STATE, bara, "like").state;
    const { state, isMatch } = decide(first, bara, "like");
    expect(isMatch).toBe(true);
    expect(state).toEqual({ seenIds: ["bara"], matchIds: ["bara"] });
  });

  it("does not change the previous state", () => {
    const before = structuredClone(INITIAL_STATE);
    decide(INITIAL_STATE, bara, "like");
    expect(INITIAL_STATE).toEqual(before);
  });
});

describe("remainingHorses", () => {
  it("skips seen horses and keeps the order", () => {
    const state = { seenIds: ["bara"], matchIds: [] };
    expect(remainingHorses(horses, state)).toEqual([pepik]);
    expect(remainingHorses(horses, INITIAL_STATE)).toEqual([bara, pepik]);
  });

  it("is empty when every horse was seen", () => {
    const state = { seenIds: ["pepik", "bara"], matchIds: [] };
    expect(remainingHorses(horses, state)).toEqual([]);
  });
});

describe("matchedHorses", () => {
  const max = { id: "max", likesYou: true };
  const all = [bara, pepik, max];

  it("lists matches in the order you matched", () => {
    const state = { seenIds: ["max", "bara"], matchIds: ["max", "bara"] };
    expect(matchedHorses(all, state)).toEqual([max, bara]);
  });

  it("is empty with no matches", () => {
    expect(matchedHorses(all, INITIAL_STATE)).toEqual([]);
  });

  it("skips ids of horses that no longer exist", () => {
    const state = { seenIds: [], matchIds: ["ghost", "bara"] };
    expect(matchedHorses(all, state)).toEqual([bara]);
  });
});

describe("restart", () => {
  it("forgets seen horses but keeps matches", () => {
    const state = { seenIds: ["bara", "pepik"], matchIds: ["bara"] };
    expect(restart(state)).toEqual({ seenIds: [], matchIds: ["bara"] });
  });
});

describe("swipeDecision", () => {
  it("likes when dragged far enough right", () => {
    expect(swipeDecision(150, 0)).toBe("like");
  });

  it("says no when dragged far enough left", () => {
    expect(swipeDecision(-150, 0)).toBe("nope");
  });

  it("counts a short but fast flick", () => {
    expect(swipeDecision(30, 800)).toBe("like");
    expect(swipeDecision(-30, -800)).toBe("nope");
  });

  it("snaps back after a small, slow drag", () => {
    expect(swipeDecision(60, 100)).toBeNull();
    expect(swipeDecision(-60, -100)).toBeNull();
  });
});
