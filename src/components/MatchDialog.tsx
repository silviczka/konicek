import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { HorseWithPhoto } from "../lib/catalog.ts";
import type { Messages } from "../lib/messages.ts";

type MatchDialogProps = {
  /** The horse you just matched with; null keeps the dialog closed. */
  horse: HorseWithPhoto | null;
  /** Your profile photo (data URL); without one the circle just says "TY". */
  profilePhoto: string | null;
  onClose: () => void;
  t: Messages;
};

export function MatchDialog({
  horse,
  profilePhoto,
  onClose,
  t,
}: MatchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const isOpen = horse !== null;

  // A native modal <dialog> traps focus and closes on Esc for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="match-title"
      className="text-ink backdrop:bg-ink/60 m-auto w-[min(24rem,calc(100%-2rem))] overflow-visible bg-transparent"
    >
      {horse && (
        <motion.div
          key={horse.id}
          initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="rounded-card border-ink bg-card shadow-card flex flex-col items-center gap-5 border-2 p-6 text-center"
        >
          <h2 id="match-title" className="font-display text-4xl font-semibold">
            {t.matchDialog.title} <span aria-hidden="true">💘</span>
          </h2>
          <div aria-hidden="true" className="flex">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt=""
                className="border-ink bg-hay size-28 rounded-full border-2 object-cover"
              />
            ) : (
              <span className="border-ink bg-hay font-display grid size-28 place-items-center rounded-full border-2 text-3xl font-semibold">
                {t.matchDialog.you}
              </span>
            )}
            <img
              src={horse.photoUrl}
              alt=""
              className="border-ink bg-blush -ml-4 size-28 rounded-full border-2 object-cover"
            />
          </div>
          <p className="text-lg">{t.matchDialog.together(horse.name)}</p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="border-ink bg-carrot font-display text-card focus-visible:outline-carrot w-full rounded-full border-2 px-6 py-3 text-xl font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-4 focus-visible:outline-offset-4 active:scale-95 motion-reduce:transition-none"
          >
            {t.matchDialog.continue}
          </button>
        </motion.div>
      )}
    </dialog>
  );
}
