import type { HorseWithPhoto } from "../lib/catalog.ts";
import type { Messages } from "../lib/messages.ts";

type HorseCardProps = {
  horse: HorseWithPhoto;
  t: Messages;
};

export function HorseCard({ horse, t }: HorseCardProps) {
  const titleId = `horse-${horse.id}-name`;

  return (
    <article
      aria-labelledby={titleId}
      className="rounded-card border-ink bg-card shadow-card flex h-full flex-col overflow-hidden border-2"
    >
      <img
        src={horse.photoUrl}
        alt={t.card.photoAlt(horse.name)}
        draggable={false}
        className="min-h-0 w-full flex-1 object-cover"
      />
      <div className="border-line flex flex-col gap-2 border-t-2 border-dashed p-5">
        <h2
          id={titleId}
          className="font-display text-4xl leading-none font-semibold"
        >
          {horse.name}, {t.card.age(horse.age)}
        </h2>
        <p className="text-ink-soft font-semibold">
          {horse.breed} · {t.card.distance(horse.distanceKm)}
        </p>
        <p className="border-line border-t-2 pt-2">{horse.bio}</p>
        <ul aria-label={t.card.interests} className="flex flex-wrap gap-2">
          {horse.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-tag border-ink bg-blush border-2 px-3 py-0.5 text-sm font-semibold"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
