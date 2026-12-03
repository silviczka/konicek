import { AnimatePresence } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { DecisionButtons } from "./components/DecisionButtons.tsx";
import { Header } from "./components/Header.tsx";
import { HorseCard } from "./components/HorseCard.tsx";
import { MatchesList } from "./components/MatchesList.tsx";
import { MatchDialog } from "./components/MatchDialog.tsx";
import { OutOfHorses } from "./components/OutOfHorses.tsx";
import { ProfileScreen } from "./components/ProfileScreen.tsx";
import { SwipeCard } from "./components/SwipeCard.tsx";
import { HORSES } from "./lib/catalog.ts";
import {
  loadLanguage,
  localizeHorses,
  saveLanguage,
  type Language,
} from "./lib/i18n.ts";
import { MESSAGES } from "./lib/messages.ts";
import { DEFAULT_PROFILE } from "./lib/profile.default.ts";
import { loadProfile, saveProfile, type Profile } from "./lib/profile.ts";
import { screenFromHash } from "./lib/screen.ts";
import { loadState, saveState } from "./lib/storage.ts";
import {
  decide,
  matchedHorses,
  remainingHorses,
  restart,
  type Decision,
} from "./lib/swipe.ts";

const HORSE_IDS = HORSES.map((horse) => horse.id);

export function App() {
  const [state, setState] = useState(() =>
    loadState(window.localStorage, HORSE_IDS),
  );
  const [language, setLanguage] = useState<Language>(() =>
    loadLanguage(window.localStorage, navigator.languages),
  );
  // Ids, not horse objects, so a language switch re-translates everything.
  const [matchId, setMatchId] = useState<string | null>(null);
  const [profile, setProfile] = useState(() =>
    loadProfile(window.localStorage, DEFAULT_PROFILE),
  );
  const [lastDecision, setLastDecision] = useState<Decision>("like");
  const [announcement, setAnnouncement] = useState("");
  const [screen, setScreen] = useState(() =>
    screenFromHash(window.location.hash),
  );

  const t = MESSAGES[language];
  const horses = useMemo(() => localizeHorses(HORSES, language), [language]);

  useEffect(() => {
    const syncScreen = () => setScreen(screenFromHash(window.location.hash));
    window.addEventListener("hashchange", syncScreen);
    return () => window.removeEventListener("hashchange", syncScreen);
  }, []);

  useEffect(() => saveState(window.localStorage, state), [state]);

  useEffect(() => {
    saveLanguage(window.localStorage, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.title = t.documentTitle[screen];
  }, [t, screen]);

  const remaining = remainingHorses(horses, state);
  const [current, next] = remaining;
  const match = horses.find((horse) => horse.id === matchId) ?? null;

  function handleDecide(decision: Decision) {
    if (!current) return;
    const result = decide(state, current, decision);
    setLastDecision(decision);
    setState(result.state);
    if (result.isMatch) setMatchId(current.id);
    setAnnouncement(
      [
        t.announce.decision(current.name, decision),
        result.isMatch && t.announce.match,
        next ? t.announce.next(next.name) : t.announce.empty,
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  function handleProfileChange(changed: Profile): boolean {
    // Only show what was really saved, so a refresh never "loses" anything.
    const saved = saveProfile(window.localStorage, changed);
    if (saved) setProfile(changed);
    return saved;
  }

  function handleRestart() {
    setState(restart(state));
    setAnnouncement(t.announce.restart);
  }

  // Arrow keys decide too, only on the deck and not while the match dialog is open.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (screen !== "deck" || matchId || event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      if (event.key === "ArrowLeft") handleDecide("nope");
      else if (event.key === "ArrowRight") handleDecide("like");
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="mx-auto flex h-dvh max-h-[56rem] w-full max-w-md flex-col gap-4 overflow-x-clip p-4">
      {/* Every screen needs a page heading; the header (with its h1) is only on the deck. */}
      {screen !== "deck" && <h1 className="sr-only">{t.appName}</h1>}
      {screen === "deck" && (
        <Header
          matchCount={state.matchIds.length}
          profilePhoto={profile.photo}
          onSwitchLanguage={() => setLanguage(t.switchLanguage.to)}
          t={t}
        />
      )}
      <main className="flex min-h-0 flex-1 flex-col gap-5">
        {screen === "profile" ? (
          <ProfileScreen
            profile={profile}
            onChange={handleProfileChange}
            language={language}
            onSwitchLanguage={() => setLanguage(t.switchLanguage.to)}
            t={t}
          />
        ) : screen === "matches" ? (
          <MatchesList matches={matchedHorses(horses, state)} t={t} />
        ) : (
          <>
            <div className="relative min-h-0 flex-1">
              {!current && (
                <OutOfHorses
                  matchCount={state.matchIds.length}
                  onRestart={handleRestart}
                  t={t}
                />
              )}
              {next && (
                <div
                  aria-hidden="true"
                  inert
                  className="absolute inset-0 scale-95"
                >
                  <HorseCard horse={next} t={t} />
                </div>
              )}
              <AnimatePresence initial={false} custom={lastDecision}>
                {current && (
                  <SwipeCard
                    key={current.id}
                    horse={current}
                    decision={lastDecision}
                    onDecide={handleDecide}
                    t={t}
                  />
                )}
              </AnimatePresence>
            </div>
            {current && <DecisionButtons onDecide={handleDecide} t={t} />}
          </>
        )}
      </main>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <MatchDialog
        horse={match}
        profilePhoto={profile.photo}
        onClose={() => setMatchId(null)}
        t={t}
      />
    </div>
  );
}
