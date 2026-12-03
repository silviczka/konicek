import type { Messages } from "../lib/messages.ts";
import { SCREEN_HASH } from "../lib/screen.ts";

type HeaderProps = {
  matchCount: number;
  onSwitchLanguage: () => void;
  t: Messages;
};

const pillClass =
  "rounded-full border-2 border-ink py-1.5 text-sm font-semibold whitespace-nowrap transition-transform min-[400px]:text-base hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot active:scale-95 motion-reduce:transition-none";

export function Header({ matchCount, onSwitchLanguage, t }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="font-display text-2xl font-semibold whitespace-nowrap min-[400px]:text-3xl">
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
          className={`${pillClass} bg-card px-3 min-[400px]:px-4`}
        >
          <span aria-hidden="true">💘 </span>
          {t.matchesLink(matchCount)}
        </a>
      </div>
    </header>
  );
}
