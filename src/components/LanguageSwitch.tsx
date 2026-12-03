import type { Messages } from "../lib/messages.ts";

type LanguageSwitchProps = {
  onSwitch: () => void;
  t: Messages;
};

/** The EN / CZ pill: always offers the other language, labeled in that language. */
export function LanguageSwitch({ onSwitch, t }: LanguageSwitchProps) {
  return (
    <button
      type="button"
      onClick={onSwitch}
      lang={t.switchLanguage.to}
      aria-label={t.switchLanguage.ariaLabel}
      className="border-ink bg-hay focus-visible:outline-carrot shrink-0 rounded-full border-2 px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 active:scale-95 motion-reduce:transition-none min-[420px]:text-base"
    >
      {t.switchLanguage.label}
    </button>
  );
}
