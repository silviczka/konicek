import { czechPlural } from "../lib/text.ts";

type OutOfHorsesProps = {
  matchCount: number;
  onRestart: () => void;
};

export function OutOfHorses({ matchCount, onRestart }: OutOfHorsesProps) {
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
        Došli koně!
      </h2>
      <p>
        Prošla jsi celou stáj. Noví koně se zatím pasou za kopcem, tak jim dej
        chvilku.
      </p>
      <p className="font-semibold">
        {matchCount > 0
          ? `Odnášíš si ${czechPlural(matchCount, ["shodu", "shody", "shod"])}. Ne že by sis vybírala. 😏`
          : "Shody zatím žádné. Zkus to znovu, třeba si někdo mezitím učesal hřívu."}
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="border-ink bg-hay font-display focus-visible:outline-carrot mt-2 rounded-full border-2 px-6 py-3 text-xl font-semibold transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 active:scale-95 motion-reduce:transition-none"
      >
        Začít znovu <span aria-hidden="true">↺</span>
      </button>
    </section>
  );
}
