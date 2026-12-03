import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react";
import type { HorseWithPhoto } from "../lib/catalog.ts";
import type { Messages } from "../lib/messages.ts";
import { SWIPE_DISTANCE, swipeDecision, type Decision } from "../lib/swipe.ts";
import { HorseCard } from "./HorseCard.tsx";

type SwipeCardProps = {
  horse: HorseWithPhoto;
  /** Direction of the latest decision; AnimatePresence passes it to the exiting card. */
  decision: Decision;
  onDecide: (decision: Decision) => void;
  t: Messages;
};

export function SwipeCard({ horse, decision, onDecide, t }: SwipeCardProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-15, 15]);
  const likeOpacity = useTransform(x, [30, SWIPE_DISTANCE], [0, 1]);
  const nopeOpacity = useTransform(x, [-SWIPE_DISTANCE, -30], [1, 0]);

  const variants = {
    enter: reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 },
    exit: (direction: Decision) =>
      reduceMotion
        ? { opacity: 0, transition: { duration: 0.15 } }
        : {
            x: direction === "like" ? 600 : -600,
            rotate: direction === "like" ? 25 : -25,
            opacity: 0,
            transition: { duration: 0.35 },
          },
  };

  function handleDragEnd(_event: PointerEvent, info: PanInfo) {
    const result = swipeDecision(info.offset.x, info.velocity.x);
    if (result) onDecide(result);
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={1}
      onDragEnd={handleDragEnd}
      custom={decision}
      variants={variants}
      initial={reduceMotion ? false : { scale: 0.95 }}
      animate="enter"
      exit="exit"
    >
      <HorseCard horse={horse} t={t} />
      <motion.span
        aria-hidden="true"
        style={{ opacity: likeOpacity }}
        className="rounded-tag border-meadow bg-card/80 font-display text-meadow pointer-events-none absolute top-8 left-6 -rotate-12 border-4 px-3 py-1 text-4xl font-bold"
      >
        {t.stamps.like}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: nopeOpacity }}
        className="rounded-tag border-nope bg-card/80 font-display text-nope pointer-events-none absolute top-8 right-6 rotate-12 border-4 px-3 py-1 text-4xl font-bold"
      >
        {t.stamps.nope}
      </motion.span>
    </motion.div>
  );
}
