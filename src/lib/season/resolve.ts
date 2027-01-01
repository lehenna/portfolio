/**
 * Precedence: `?atmosphere=`, then the saved choice, then the date.
 * It has no outside references: the head script embeds its source (see head.ts).
 */
export function pickAtmosphere(
  query: string | null,
  stored: string | null,
  ids: readonly string[],
  byDate: string,
): string {
  const known = (value: string | null): value is string => value === 'none' || ids.includes(value ?? '');
  if (known(query)) return query;
  if (known(stored)) return stored;
  return byDate;
}
