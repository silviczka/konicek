import { formatNumber, type Language } from "./i18n.ts";
import type { Screen } from "./screen.ts";
import type { Decision } from "./swipe.ts";
import { czechPlural } from "./text.ts";

/**
 * Every UI text, per language. English is written for English speakers,
 * not translated word for word: its own puns, sayings and names.
 */
export type Messages = {
  appName: string;
  documentTitle: Record<Screen, string>;
  /** The button that switches to the *other* language, labeled in that language. */
  switchLanguage: { to: Language; label: string; ariaLabel: string };
  matchesLink: (count: number) => string;
  card: {
    age: (age: number) => string;
    distance: (km: number) => string;
    photoAlt: (name: string) => string;
    interests: string;
  };
  stamps: Record<Decision, string>;
  buttons: Record<Decision, { label: string; title: string }>;
  matchDialog: {
    title: string;
    you: string;
    together: (name: string) => string;
    continue: string;
  };
  outOfHorses: {
    title: string;
    text: string;
    withMatches: (count: number) => string;
    noMatches: string;
    restart: string;
  };
  matches: { back: string; title: string; empty: string; goSwipe: string };
  profile: {
    link: string;
    title: string;
    back: string;
    preview: string;
    anonymous: string;
    noPhoto: string;
    upload: string;
    change: string;
    remove: string;
    name: string;
    namePlaceholder: string;
    age: string;
    agePlaceholder: string;
    bio: string;
    bioPlaceholder: string;
    interests: string;
    interestsHint: string;
    /** Which language version of the profile you are editing. */
    editingIn: string;
    /** Button that switches to the other language to edit that version. */
    editOther: string;
    privacy: string;
    notImage: string;
    saveFailed: string;
  };
  announce: {
    decision: (name: string, decision: Decision) => string;
    match: string;
    next: (name: string) => string;
    empty: string;
    restart: string;
  };
};

function distance(
  km: number,
  language: Language,
  words: { fence: string; away: string },
) {
  if (km < 0.05) return words.fence;
  if (km < 1) return `${Math.round(km * 1000)} m ${words.away}`;
  return `${formatNumber(km, language)} km ${words.away}`;
}

const cs: Messages = {
  appName: "Koníček",
  documentTitle: {
    deck: "Koníček 🐴",
    matches: "Tvoje shody · Koníček 🐴",
    profile: "Můj profil · Koníček 🐴",
  },
  switchLanguage: { to: "en", label: "EN", ariaLabel: "Switch to English" },
  matchesLink: (count) => `Shody (${count})`,
  card: {
    age: (age) => formatNumber(age, "cs"),
    distance: (km) =>
      distance(km, "cs", { fence: "hned za plotem", away: "od tebe" }),
    photoAlt: (name) => `${name} na profilovce`,
    interests: "Zájmy",
  },
  stamps: { like: "ÍHAHA!", nope: "PRRR!" },
  buttons: {
    nope: { label: "Ne, další kůň", title: "Ne (šipka doleva)" },
    like: { label: "Ano, líbí se mi", title: "Ano (šipka doprava)" },
  },
  matchDialog: {
    title: "Je to shoda!",
    you: "TY",
    together: (name) => `Ty a ${name} se máte rádi.`,
    continue: "Hledat dál",
  },
  outOfHorses: {
    title: "Došli koně!",
    text: "Prošla jsi celou stáj. Noví koně se zatím pasou za kopcem, tak jim dej chvilku.",
    withMatches: (count) =>
      `Odnášíš si ${czechPlural(count, ["shodu", "shody", "shod"])}. Ne že by sis vybírala. 😏`,
    noMatches:
      "Shody zatím žádné. Zkus to znovu, třeba si někdo mezitím učesal hřívu.",
    restart: "Začít znovu",
  },
  matches: {
    back: "Zpět",
    title: "Tvoje shody",
    empty: "Zatím žádná shoda… Swipuj dál!",
    goSwipe: "Jdu swipovat",
  },
  profile: {
    link: "Můj profil",
    title: "Můj profil",
    back: "Zpět",
    preview: "Takhle tě vidí koně",
    anonymous: "Tajemná neznámá",
    noPhoto: "Zatím bez fotky",
    upload: "Nahrát fotku",
    change: "Změnit fotku",
    remove: "Odebrat",
    name: "Jméno",
    namePlaceholder: "Jak ti říkají v ohradě?",
    age: "Věk",
    agePlaceholder: "Kolik ti je? Klidně kreativně.",
    bio: "O mně",
    bioPlaceholder:
      "Napiš něco, na co by kůň swipnul doprava. Zmínka o mrkvi pomáhá.",
    interests: "Zájmy",
    interestsHint: "Až 3, oddělené čárkou. Třeba: mrkev, jízda, kafe",
    editingIn:
      "Upravuješ českou verzi. Prázdná pole se převezmou z té anglické.",
    editOther: "Upravit anglickou verzi",
    privacy:
      "Všechno zůstává jen v tomhle prohlížeči. Koně nikomu nic nevyzvoní.",
    notImage: "Tohle není obrázek. Koně chtějí vidět tvář!",
    saveFailed: "Fotku se nepodařilo uložit. Zkus jinou, menší.",
  },
  announce: {
    decision: (name, decision) =>
      `${name}: ${decision === "like" ? "ano" : "ne"}.`,
    match: "Je to shoda!",
    next: (name) => `Další na řadě: ${name}.`,
    empty: "Došli koně.",
    restart: "Jedeme znovu od začátku!",
  },
};

const en: Messages = {
  appName: "Neighbr",
  documentTitle: {
    deck: "Neighbr 🐴",
    matches: "Your matches · Neighbr 🐴",
    profile: "My profile · Neighbr 🐴",
  },
  switchLanguage: { to: "cs", label: "CZ", ariaLabel: "Přepnout do češtiny" },
  matchesLink: (count) => `Matches (${count})`,
  card: {
    age: (age) => formatNumber(age, "en"),
    distance: (km) =>
      distance(km, "en", { fence: "just over the fence", away: "away" }),
    photoAlt: (name) => `${name}'s profile pic`,
    interests: "Interests",
  },
  stamps: { like: "YEEHAW!", nope: "WHOA!" },
  buttons: {
    nope: { label: "Nope, next horse", title: "Nope (left arrow)" },
    like: { label: "Yes, I like this one", title: "Yes (right arrow)" },
  },
  matchDialog: {
    title: "It's a match!",
    you: "YOU",
    together: (name) =>
      `You and ${name} are officially in a stable relationship.`,
    continue: "Keep trotting",
  },
  outOfHorses: {
    title: "Hold your horses!",
    text: "That's the whole stable. The new arrivals are still out to pasture, so give them a minute.",
    withMatches: (count) =>
      `You're riding off with ${count === 1 ? "1 match" : `${count} matches`}. Not too shabby. 😏`,
    noMatches:
      "No matches yet. Try again – maybe someone's had a mane makeover since.",
    restart: "Saddle up again",
  },
  matches: {
    back: "Back",
    title: "Your matches",
    empty: "No matches yet… Plenty more horses in the field!",
    goSwipe: "Back to swiping",
  },
  profile: {
    link: "My profile",
    title: "My profile",
    back: "Back",
    preview: "How the horses see you",
    anonymous: "Mysterious Stranger",
    noPhoto: "No photo yet",
    upload: "Upload a photo",
    change: "Change photo",
    remove: "Remove",
    name: "Name",
    namePlaceholder: "What do they call you at the stables?",
    age: "Age",
    agePlaceholder: "How many candles? Fibbing allowed.",
    bio: "About me",
    bioPlaceholder:
      "Write something a horse would swipe right on. Mentioning carrots helps.",
    interests: "Interests",
    interestsHint: "Up to 3, comma separated. E.g. carrots, riding, coffee",
    editingIn:
      "You're editing the English version. Empty fields borrow from the Czech one.",
    editOther: "Upravit českou verzi",
    privacy: "Everything stays in this browser. The horses won't tell a soul.",
    notImage: "That's not a picture. The horses want to see your face!",
    saveFailed: "Couldn't save that photo. Try a smaller one.",
  },
  announce: {
    decision: (name, decision) =>
      `${name}: ${decision === "like" ? "yes" : "no"}.`,
    match: "It's a match!",
    next: (name) => `Up next: ${name}.`,
    empty: "No more horses.",
    restart: "Back to the starting gate!",
  },
};

export const MESSAGES: Record<Language, Messages> = { cs, en };
