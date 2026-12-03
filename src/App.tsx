import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { DecisionButtons } from "./components/DecisionButtons.tsx";
import { Header } from "./components/Header.tsx";
import { HorseCard } from "./components/HorseCard.tsx";
import { MatchesList } from "./components/MatchesList.tsx";
import { MatchDialog } from "./components/MatchDialog.tsx";
import { OutOfHorses } from "./components/OutOfHorses.tsx";
import { SwipeCard } from "./components/SwipeCard.tsx";
import { HORSES, type HorseWithPhoto } from "./lib/catalog.ts";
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
  const [match, setMatch] = useState<HorseWithPhoto | null>(null);
  const [lastDecision, setLastDecision] = useState<Decision>("like");
  const [announcement, setAnnouncement] = useState("");
  const [screen, setScreen] = useState(() =>
    screenFromHash(window.location.hash),
  );

  useEffect(() => {
    const syncScreen = () => setScreen(screenFromHash(window.location.hash));
    window.addEventListener("hashchange", syncScreen);
    return () => window.removeEventListener("hashchange", syncScreen);
  }, []);

  useEffect(() => saveState(window.localStorage, state), [state]);

  const remaining = remainingHorses(HORSES, state);
  const [current, next] = remaining;

  function handleDecide(decision: Decision) {
    if (!current) return;
    const result = decide(state, current, decision);
    setLastDecision(decision);
    setState(result.state);
    if (result.isMatch) setMatch(current);
    setAnnouncement(
      [
        `${current.name}: ${decision === "like" ? "ano" : "ne"}.`,
        result.isMatch && "Je to shoda!",
        next ? `Další na řadě: ${next.name}.` : "Došli koně.",
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  function handleRestart() {
    setState(restart(state));
    setAnnouncement("Jedeme znovu od začátku!");
  }

  // Arrow keys decide too, only on the deck and not while the match dialog is open.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        screen !== "deck" ||
        match ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey
      )
        return;
      if (event.metaKey || event.shiftKey) return;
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
      {screen === "deck" && <Header matchCount={state.matchIds.length} />}
      <main className="flex min-h-0 flex-1 flex-col gap-5">
        {screen === "matches" ? (
          <MatchesList matches={matchedHorses(HORSES, state)} />
        ) : (
          <>
            <div className="relative min-h-0 flex-1">
              {!current && (
                <OutOfHorses
                  matchCount={state.matchIds.length}
                  onRestart={handleRestart}
                />
              )}
              {next && (
                <div
                  aria-hidden="true"
                  inert
                  className="absolute inset-0 scale-95"
                >
                  <HorseCard horse={next} />
                </div>
              )}
              <AnimatePresence initial={false} custom={lastDecision}>
                {current && (
                  <SwipeCard
                    key={current.id}
                    horse={current}
                    decision={lastDecision}
                    onDecide={handleDecide}
                  />
                )}
              </AnimatePresence>
            </div>
            {current && <DecisionButtons onDecide={handleDecide} />}
          </>
        )}
      </main>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <MatchDialog horse={match} onClose={() => setMatch(null)} />
    </div>
  );
}
