---
name: novy-kun
description: Add a new horse to Koníček (podklady/kone.json + its SVG portrait in podklady/kone/). Use when the user asks to add, create or invent a horse ("přidej koně", "nový kůň", "vymysli koně").
---

# Add a new horse 🐴

The user gives some details (name, breed, a joke idea…). Make up the rest in the spirit of the other horses.

## 1. Fill in the data

Read `podklady/kone.json` first and match its tone. A new entry has exactly these fields:

| field        | rule                                                                              |
| ------------ | --------------------------------------------------------------------------------- |
| `id`         | name in lowercase without diacritics, only `a-z`, `0-9`, `-` (Žofka → `zofka`)    |
| `name`       | Czech name, diacritics welcome                                                    |
| `age`        | number ≥ 0 (absurd values are fine if they are the joke, see Trojan: 3200)        |
| `breed`      | real breed, or a pun ("Jednorožec (startup)")                                     |
| `distanceKm` | number ≥ 0, may be decimal (0.2 = 200 m)                                          |
| `likesYou`   | `true` = it will be a match; ask the user if they did not say                     |
| `bio`        | 1–2 sentences in Czech, first person, funny, dating-profile style, max ~110 chars |
| `interests`  | 3 short lowercase Czech tags                                                      |
| `photo`      | always `kone/<id>.svg`                                                            |

The `id` must not already exist. Append the horse to the end of the list and keep the file's 2-space JSON formatting.

## 2. Write the English profile

The app also runs in English. Add the horse to `src/lib/horses.en.ts` under the same `id`, with `name`, `breed`, `bio` and `interests` (same number of interests as in Czech).

Don't translate word for word: write it the way an English dating profile would be funny. Swap Czech names, puns and references for English ones (Bára → Bonnie, Hopík the rocking horse → Rocky, Tatranky → trail mix). Keep the facts the same: it's the same horse.

## 3. Draw the portrait

Create `podklady/kone/<id>.svg`. Open an existing portrait (e.g. `podklady/kone/bara.svg`) and follow its structure:

- `viewBox="0 0 600 800"`, `width="600" height="800"`
- a soft vertical `linearGradient` background in warm colors, a few white translucent circles, a hill at the bottom
- the horse head in the middle, front view, in the same flat cartoon style
- one or two props that tell the joke of the bio (glasses, a hat, a carrot…)
- give it its own color scheme so it doesn't look like a copy of another horse

Only add files to `podklady/`; never delete or move anything there.

## 4. Check it

Run `npm test`. `src/lib/catalog.test.ts` loads kone.json through `parseHorses` and fails with the horse's position and the broken field if something is wrong. It also fails if the SVG is missing. `src/lib/i18n.test.ts` fails if the English profile is missing or has a different number of interests. Fix it and run again until everything passes.

Then tell the user (in Czech) who you added, with the bio in both languages, and that they will see the horse in the app (`npm run dev`).
