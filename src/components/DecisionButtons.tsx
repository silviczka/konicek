import type { Messages } from "../lib/messages.ts";
import type { Decision } from "../lib/swipe.ts";

type DecisionButtonsProps = {
  onDecide: (decision: Decision) => void;
  t: Messages;
};

const buttonClass =
  "grid size-18 touch-manipulation place-items-center rounded-full border-2 border-ink bg-card text-3xl shadow-card transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot active:scale-95 motion-reduce:transition-none";

export function DecisionButtons({ onDecide, t }: DecisionButtonsProps) {
  return (
    <div className="flex justify-center gap-12">
      <button
        type="button"
        onClick={() => onDecide("nope")}
        aria-label={t.buttons.nope.label}
        aria-keyshortcuts="ArrowLeft"
        title={t.buttons.nope.title}
        className={`${buttonClass} text-nope`}
      >
        <span aria-hidden="true">✕</span>
      </button>
      <button
        type="button"
        onClick={() => onDecide("like")}
        aria-label={t.buttons.like.label}
        aria-keyshortcuts="ArrowRight"
        title={t.buttons.like.title}
        className={`${buttonClass} text-carrot`}
      >
        <span aria-hidden="true">♥</span>
      </button>
    </div>
  );
}
