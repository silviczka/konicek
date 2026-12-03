import { INITIAL_STATE, type SwipeState } from "./swipe.ts";

export const STORAGE_KEY = "konicek:v1";

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

function idList(value: unknown, knownIds: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  const ids = value.filter(
    (id): id is string => typeof id === "string" && knownIds.has(id),
  );
  return [...new Set(ids)];
}

/**
 * Reads the saved state. Anything broken or unknown (e.g. a horse removed
 * from kone.json) is dropped instead of crashing the app.
 */
export function loadState(
  storage: ReadableStorage,
  knownIds: string[],
): SwipeState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return INITIAL_STATE;
    const { seenIds, matchIds } = data as Record<string, unknown>;
    const known = new Set(knownIds);
    return {
      seenIds: idList(seenIds, known),
      matchIds: idList(matchIds, known),
    };
  } catch {
    return INITIAL_STATE;
  }
}

/** Saves the state. Fails silently (private mode, full storage): the app still works. */
export function saveState(storage: WritableStorage, state: SwipeState): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Not worth bothering the user about; they just lose persistence.
  }
}
