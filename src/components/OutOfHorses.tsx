import type { Messages } from "../lib/messages.ts";

type OutOfHorsesProps = {
  matchCount: number;
  onRestart: () => void;
  t: Messages;
};

export function OutOfHorses({ matchCount, onRestart, t }: OutOfHorsesProps) {
  return (
    <section
      aria-labelledby="out-of-horses-title"
      className="rounded-card border-line absolute inset-0 flex flex-col items-center justify-center gap-4 border-2 border-dashed p-8 text-center"
    >
      <p aria-hidden="true" className="text-6xl">
        🐴💨
      </p>
      <h2
        id="out-of-horses-title"
        className="font-display text-4xl font-semibold"
      >
        {t.outOfHorses.title}
      </h2>
      <p>{t.outOfHorses.text}</p>
      <p className="font-semibold">
        {matchCount > 0
          ? t.outOfHorses.withMatches(matchCount)
          : t.outOfHorses.noMatches}
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="border-ink bg-hay font-display focus-visible:outline-carrot mt-2 rounded-full border-2 px-6 py-3 text-xl font-semibold transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 active:scale-95 motion-reduce:transition-none"
      >
        {t.outOfHorses.restart} <span aria-hidden="true">↺</span>
      </button>
    </section>
  );
}
