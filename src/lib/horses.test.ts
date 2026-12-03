import { describe, expect, it } from "vitest";
import { formatDistance, formatNumber, parseHorses } from "./horses.ts";

const validHorse = {
  id: "bara",
  name: "Bára",
  age: 6,
  breed: "Hafling",
  distanceKm: 3,
  likesYou: true,
  bio: "Seno platím já.",
  interests: ["louky"],
  photo: "kone/bara.svg",
};

describe("parseHorses", () => {
  it("accepts valid horses", () => {
    expect(parseHorses([validHorse])).toEqual([validHorse]);
  });

  it("rejects data that is not a list", () => {
    expect(() => parseHorses({})).toThrow("must be a list");
  });

  it.each([
    ["id with diacritics", { id: "žofka", photo: "kone/žofka.svg" }, "id"],
    ["empty name", { name: " " }, "name"],
    ["negative age", { age: -1 }, "age"],
    ["distance as text", { distanceKm: "3" }, "distanceKm"],
    ["missing likesYou", { likesYou: undefined }, "likesYou"],
    ["no interests", { interests: [] }, "interests"],
    ["photo not matching id", { photo: "kone/max.svg" }, "photo"],
  ])("rejects %s", (_, override, field) => {
    expect(() => parseHorses([{ ...validHorse, ...override }])).toThrow(field);
  });

  it("names the broken horse by its position", () => {
    expect(() => parseHorses([validHorse, { ...validHorse, age: -1 }])).toThrow(
      "horse #1",
    );
  });

  it("rejects duplicate ids", () => {
    expect(() => parseHorses([validHorse, validHorse])).toThrow("duplicate");
  });
});

describe("formatNumber", () => {
  it("uses Czech separators", () => {
    expect(formatNumber(3200)).toBe("3 200");
    expect(formatNumber(0.5)).toBe("0,5");
  });
});

describe("formatDistance", () => {
  it("shows meters under one kilometer", () => {
    expect(formatDistance(0.2)).toBe("200 m od tebe");
  });

  it("shows kilometers from one kilometer up", () => {
    expect(formatDistance(1)).toBe("1 km od tebe");
    expect(formatDistance(1840)).toBe("1 840 km od tebe");
  });

  it("has a joke for horses right next door", () => {
    expect(formatDistance(0)).toBe("hned za plotem");
  });
});
