import type { Messages } from "../lib/messages.ts";
import { SCREEN_HASH } from "../lib/screen.ts";

type HeaderProps = {
  matchCount: number;
  /** Your profile photo (data URL), or null for a placeholder. */
  profilePhoto: string | null;
  onSwitchLanguage: () => void;
  t: Messages;
};

const focusRing =
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot";
const pillClass = `rounded-full border-2 border-ink py-1.5 text-sm font-semibold whitespace-nowrap transition-transform min-[420px]:text-base hover:scale-105 active:scale-95 motion-reduce:transition-none ${focusRing}`;

export function Header({
  matchCount,
  profilePhoto,
  onSwitchLanguage,
  t,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="font-display text-2xl font-semibold whitespace-nowrap">
        <span aria-hidden="true">🐴 </span>
        {t.appName}
      </h1>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onSwitchLanguage}
          lang={t.switchLanguage.to}
          aria-label={t.switchLanguage.ariaLabel}
          className={`${pillClass} bg-hay px-3`}
        >
          {t.switchLanguage.label}
        </button>
        <a
          href={SCREEN_HASH.matches}
          aria-label={t.matchesLink(matchCount)}
          className={`${pillClass} bg-card px-3 min-[420px]:px-4`}
        >
          <span aria-hidden="true">
            💘 {/* Narrow phones get just the number, so the header fits. */}
            <span className="min-[420px]:hidden">{matchCount}</span>
            <span className="hidden min-[420px]:inline">
              {t.matchesLink(matchCount)}
            </span>
          </span>
        </a>
        <a
          href={SCREEN_HASH.profile}
          aria-label={t.profile.link}
          title={t.profile.link}
          className={`border-ink bg-blush grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border-2 transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none min-[420px]:size-10 ${focusRing}`}
        >
          {profilePhoto ? (
            <img src={profilePhoto} alt="" className="size-full object-cover" />
          ) : (
            <span aria-hidden="true">🙂</span>
          )}
        </a>
      </div>
    </header>
  );
}
