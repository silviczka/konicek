import type { Decision } from "../lib/swipe.ts";

type DecisionButtonsProps = {
  onDecide: (decision: Decision) => void;
};

const buttonClass =
  "grid size-18 place-items-center rounded-full border-2 border-ink bg-card text-3xl shadow-card transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot active:scale-95 motion-reduce:transition-none";

export function DecisionButtons({ onDecide }: DecisionButtonsProps) {
  return (
    <div className="flex justify-center gap-12">
      <button
        type="button"
        onClick={() => onDecide("nope")}
        aria-label="Ne, další kůň"
        aria-keyshortcuts="ArrowLeft"
        title="Ne (šipka doleva)"
        className={`${buttonClass} text-nope`}
      >
        <span aria-hidden="true">✕</span>
      </button>
      <button
        type="button"
        onClick={() => onDecide("like")}
        aria-label="Ano, líbí se mi"
        aria-keyshortcuts="ArrowRight"
        title="Ano (šipka doprava)"
        className={`${buttonClass} text-carrot`}
      >
        <span aria-hidden="true">♥</span>
      </button>
    </div>
  );
}
