import type { HorseText } from "./horses.ts";

/**
 * English profiles, keyed by horse id. Not word-for-word translations:
 * names, jokes and references are swapped for ones that land in English.
 * src/lib/i18n.test.ts fails if a horse from kone.json is missing here.
 */
export const HORSE_TEXTS_EN: Record<string, HorseText> = {
  bara: {
    name: "Bonnie",
    breed: "Haflinger",
    bio: "Looking for someone to take long walks in the meadow with. The hay's on me.",
    interests: ["meadows", "carrots", "sunsets"],
  },
  trojan: {
    name: "Trojan",
    breed: "Trojan Horse (wooden)",
    bio: "Forget what they say about Greeks bearing gifts. Just open the gate 😉",
    interests: ["history", "surprises", "Greek food"],
  },
  pepik: {
    name: "Peanut",
    breed: "Shetland pony",
    bio: "Small but mighty. I fit in a lift – and in your heart.",
    interests: ["lifts", "apples", "dad jokes"],
  },
  hvezda: {
    name: "Stella",
    breed: "Arabian",
    bio: "I run a marathon before breakfast. Looking for a gym buddy who never skips leg day.",
    interests: ["running", "protein shakes", "smartwatches"],
  },
  unicornelius: {
    name: "Unicornelius",
    breed: "Unicorn (startup)",
    bio: "Technically still a horse. Billion-dollar valuation, zero revenue. Disrupting the stable.",
    interests: ["investors", "pitch decks", "rainbows"],
  },
  doubek: {
    name: "Oakley",
    breed: "Kladruber",
    bio: "Senior developer. Been coding since jQuery. Spaces, not tabs. End of discussion.",
    interests: ["refactoring", "Vim", "porridge"],
  },
  lucka: {
    name: "Dotty",
    breed: "Appaloosa",
    bio: "Spotty like your first website from 2003 – and I blink just as much.",
    interests: ["retro", "GIFs", "karaoke"],
  },
  ferda: {
    name: "Byron",
    breed: "Friesian",
    bio: "Curly mane, zero drama. Goth photoshoot pics available on request.",
    interests: ["photography", "poetry", "conditioner"],
  },
  daisy: {
    name: "Daisy",
    breed: "Mustang",
    bio: "Wild at heart. Can't stand fences. Open the gate and I'll ride off into the sunset.",
    interests: ["freedom", "camping", "country music"],
  },
  zofka: {
    name: "Heidi",
    breed: "Hucul pony",
    bio: "Mountains, hiking and trail mix. You carry the backpack, I'll carry you.",
    interests: ["mountains", "trail mix", "hiking maps"],
  },
  max: {
    name: "Max",
    breed: "Lipizzaner",
    bio: "I dance in Vienna, but I'd happily waltz my way to you. Croquet on Sundays.",
    interests: ["ballet", "Vienna", "croquet"],
  },
  hopik: {
    name: "Rocky",
    breed: "Rocking horse",
    bio: "Not much of a talker, but boy, do I rock. You'll find me in the nursery.",
    interests: ["rocking", "Christmas", "the nursery"],
  },
  kafik: {
    name: "Mocha",
    breed: "Shetland pony (barista)",
    bio: "I'll make you a flat white with a heart in the foam. Then I'll give you a lift home.",
    interests: ["latte art", "coffee beans", "early shifts"],
  },
};
