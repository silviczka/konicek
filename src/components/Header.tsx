import { SCREEN_HASH } from "../lib/screen.ts";

type HeaderProps = {
  matchCount: number;
};

export function Header({ matchCount }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="font-display text-3xl font-semibold">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <a
        href={SCREEN_HASH.matches}
        className="border-ink bg-card focus-visible:outline-carrot rounded-full border-2 px-4 py-1.5 font-semibold transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 active:scale-95 motion-reduce:transition-none"
      >
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </a>
    </header>
  );
}
