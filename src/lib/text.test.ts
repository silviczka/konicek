import { describe, expect, it } from "vitest";
import { czechPlural } from "./text.ts";

const shoda: [string, string, string] = ["shodu", "shody", "shod"];

describe("czechPlural", () => {
  it.each([
    [0, "0 shod"],
    [1, "1 shodu"],
    [2, "2 shody"],
    [4, "4 shody"],
    [5, "5 shod"],
    [12, "12 shod"],
  ])("%i -> %s", (count, expected) => {
    expect(czechPlural(count, shoda)).toBe(expected);
  });
});
