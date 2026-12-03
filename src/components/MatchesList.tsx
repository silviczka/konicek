import { useEffect, useRef } from "react";
import type { HorseWithPhoto } from "../lib/catalog.ts";
import type { Messages } from "../lib/messages.ts";
import { SCREEN_HASH } from "../lib/screen.ts";

type MatchesListProps = {
  matches: HorseWithPhoto[];
  t: Messages;
};

const linkClass =
  "rounded-full focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot";

export function MatchesList({ matches, t }: MatchesListProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Moving focus to the heading tells keyboard and screen reader users the screen changed.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section
      aria-labelledby="matches-title"
      className="flex min-h-0 flex-1 flex-col gap-6"
    >
      <a
        href={SCREEN_HASH.deck}
        className={`text-ink-soft hover:text-ink self-start px-1 font-semibold ${linkClass}`}
      >
        <span aria-hidden="true">← </span>
        {t.matches.back}
      </a>
      <h2
        id="matches-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-4xl font-semibold outline-none"
      >
        {t.matches.title}
      </h2>

      {matches.length === 0 ? (
        <div className="rounded-card border-line flex flex-col items-center gap-4 border-2 border-dashed p-8 text-center">
          <p className="text-lg font-semibold">
            {t.matches.empty} <span aria-hidden="true">🐴💔</span>
          </p>
          <a
            href={SCREEN_HASH.deck}
            className={`border-ink bg-hay font-display border-2 px-6 py-2 text-xl font-semibold ${linkClass}`}
          >
            {t.matches.goSwipe}
          </a>
        </div>
      ) : (
        <ul className="-mx-1 grid min-h-0 grid-cols-3 content-start gap-x-3 gap-y-5 overflow-y-auto px-1 pt-1 pb-4">
          {matches.map((horse) => (
            <li key={horse.id} className="flex flex-col items-center gap-2">
              <img
                src={horse.photoUrl}
                alt=""
                className="border-ink bg-blush shadow-card aspect-square w-full rounded-full border-2 object-cover"
              />
              <span className="text-center font-semibold">{horse.name}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
