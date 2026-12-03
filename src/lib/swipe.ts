export type Decision = "like" | "nope";

/** What the user has done so far: who they saw and who they matched with. */
export type SwipeState = {
  seenIds: string[];
  matchIds: string[];
};

export const INITIAL_STATE: SwipeState = { seenIds: [], matchIds: [] };

type Swipeable = { id: string; likesYou: boolean };

/** Horses still waiting for a decision, in their original order. */
export function remainingHorses<T extends Swipeable>(
  horses: T[],
  state: SwipeState,
): T[] {
  const seen = new Set(state.seenIds);
  return horses.filter((horse) => !seen.has(horse.id));
}

/** Matched horses, in the order you matched with them (oldest first). */
export function matchedHorses<T extends Swipeable>(
  horses: T[],
  state: SwipeState,
): T[] {
  const byId = new Map(horses.map((horse) => [horse.id, horse]));
  return state.matchIds.flatMap((id) => byId.get(id) ?? []);
}

/** Records a decision. It's a match when the user likes a horse that likes them back. */
export function decide(
  state: SwipeState,
  horse: Swipeable,
  decision: Decision,
): { state: SwipeState; isMatch: boolean } {
  const isMatch = decision === "like" && horse.likesYou;
  const seenIds = state.seenIds.includes(horse.id)
    ? state.seenIds
    : [...state.seenIds, horse.id];
  const matchIds =
    isMatch && !state.matchIds.includes(horse.id)
      ? [...state.matchIds, horse.id]
      : state.matchIds;
  return { state: { seenIds, matchIds }, isMatch };
}

/** Starts the deck over. Matches stay: love doesn't reset. */
export function restart(state: SwipeState): SwipeState {
  return { seenIds: [], matchIds: state.matchIds };
}

/** How far (px) or how fast (px/s) a card must be flung to count as a decision. */
export const SWIPE_DISTANCE = 120;
export const SWIPE_VELOCITY = 500;

/** Turns the end of a drag into a decision, or null when the card should snap back. */
export function swipeDecision(
  offsetX: number,
  velocityX: number,
): Decision | null {
  if (offsetX > SWIPE_DISTANCE || velocityX > SWIPE_VELOCITY) return "like";
  if (offsetX < -SWIPE_DISTANCE || velocityX < -SWIPE_VELOCITY) return "nope";
  return null;
}
