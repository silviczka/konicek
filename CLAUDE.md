# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Koníček 🐴: "Tinder for horses", frontend only (no backend, no login). Built step by step in the ReactGirls AI jam #2 workshop.

## Commands

- `npm run dev`: dev server on http://localhost:5173
- `npm run build`: type-check (`tsc -b`) + production build
- `npm test`: Vitest once (`npm run test:watch` for watch mode)
- single test: `npx vitest run src/lib/swipe.test.ts` or `npx vitest run -t "test name"`
- `npm run lint` (oxlint) · `npm run format` (Prettier)

## Project

- `podklady/` is source material: `brief.md` (requirements, MVP + bonuses), `skica.png` (sketch: 1 card, 2 match popup, 3 matches list), `kone.json` (horse data, `likesYou: true` = match), `kone/*.svg`. Read the brief before features. Never delete or move this folder.
- Stack fixed by the brief: React 19 + TypeScript + Vite, Tailwind CSS v4, `motion` for animation and dragging, Vitest for logic tests.
- Tailwind v4 has no `tailwind.config`: it's set up through `@tailwindcss/vite` in `vite.config.ts`, and theme lives in `src/index.css` (`@import "tailwindcss"` + `@theme`).
- Vitest runs in the `node` environment (no DOM): test pure logic, not components.
- TS uses `verbatimModuleSyntax` (use `import type` for types) and imports keep the `.ts`/`.tsx` extension.
- Prettier uses `prettier-plugin-tailwindcss` (sorts classes); `podklady/` is ignored by Prettier.
- Checkpoint branches `origin/krok-1` … `origin/krok-6` hold the reference solution for each workshop step.

## Rules

- Function components with a named export, one component per file in `src/components/`.
- Logic without React goes to `src/lib/`, with a test next to it (`*.test.ts`).
- UI texts with humor, in Czech and English: all of them live in `src/lib/messages.ts` (never hardcode texts in components), English horse profiles in `src/lib/horses.en.ts`. English is adapted, not translated word for word (own puns, sayings, names). Code (names, comments) in English.
- Colors, fonts and radii only from design tokens in `src/index.css` (`@theme`), never hardcoded values.
- No new dependencies without asking first.
- Before saying "done", `npm run build` and `npm test` must pass.
- Small commits, messages in Czech in the imperative ("Přidej kartu koně").
