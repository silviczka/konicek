import type { Language } from "../lib/i18n.ts";
import type { Messages } from "../lib/messages.ts";
import { interestTags, textIn, type Profile } from "../lib/profile.ts";

type ProfileCardProps = {
  profile: Profile;
  language: Language;
  t: Messages;
};

/** Your profile, styled like a horse card: "how the horses see you". */
export function ProfileCard({ profile, language, t }: ProfileCardProps) {
  const name = textIn(profile.name, language) || t.profile.anonymous;
  const age = textIn(profile.age, language);
  const bio = textIn(profile.bio, language);
  const tags = interestTags(textIn(profile.interests, language));

  return (
    <article
      aria-label={t.profile.preview}
      className="rounded-card border-ink bg-card shadow-card flex flex-col items-center gap-3 border-2 p-5 text-center"
    >
      {profile.photo ? (
        <img
          src={profile.photo}
          alt=""
          className="border-ink bg-card size-32 rounded-full border-2 object-cover"
        />
      ) : (
        <span className="border-ink-soft bg-cream text-ink-soft grid size-32 place-items-center rounded-full border-2 border-dashed px-3 text-sm font-semibold">
          {t.profile.noPhoto}
        </span>
      )}
      <h3 className="font-display text-3xl leading-tight font-semibold">
        {name}
        {age && `, ${age}`}
      </h3>
      {bio && <p>{bio}</p>}
      {tags.length > 0 && (
        <ul
          aria-label={t.card.interests}
          className="flex flex-wrap justify-center gap-2"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-tag border-ink bg-blush border-2 px-3 py-0.5 text-sm font-semibold"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
