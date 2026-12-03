type HeaderProps = {
  matchCount: number;
};

export function Header({ matchCount }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="font-display text-3xl font-semibold">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <p className="border-ink bg-card rounded-full border-2 px-4 py-1.5 font-semibold">
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </p>
    </header>
  );
}
