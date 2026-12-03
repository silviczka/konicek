/**
 * Czech plural with the number: 1 shoda, 2–4 shody, 0 or 5+ shod.
 * `forms` = [one, few (2–4), many].
 */
export function czechPlural(
  count: number,
  forms: [one: string, few: string, many: string],
): string {
  const [one, few, many] = forms;
  const word = count === 1 ? one : count >= 2 && count <= 4 ? few : many;
  return `${count} ${word}`;
}
