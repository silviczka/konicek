import { Header } from "./components/Header.tsx";
import { HorseCard } from "./components/HorseCard.tsx";
import { HORSES } from "./lib/catalog.ts";

export function App() {
  // Step 2 shows just the first horse; swiping through them comes in step 3.
  const horse = HORSES[0];

  return (
    <div className="mx-auto flex h-dvh max-h-[56rem] w-full max-w-md flex-col gap-4 p-4">
      <Header matchCount={0} />
      <main className="min-h-0 flex-1">
        {horse && <HorseCard horse={horse} />}
      </main>
    </div>
  );
}
