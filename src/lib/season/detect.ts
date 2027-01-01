import { detectSeason } from '@sillarui/core';
import { ATMOSPHERE_IDS } from './meta';
import type { AtmosphereId } from './types';

export function isAtmosphereId(value: string | null | undefined): value is AtmosphereId {
  return ATMOSPHERE_IDS.includes(value as AtmosphereId);
}

/** Each atmosphere's dates are Sillar UI's default rules. */
export function detectAtmosphere(date: Date = new Date()): AtmosphereId {
  return (detectSeason(date) as AtmosphereId | undefined) ?? 'winter';
}

/** Override: `?atmosphere=` or `localStorage.atmosphere-override`. */
export function resolveAtmosphere(date: Date = new Date()): AtmosphereId {
  if (typeof window === 'undefined') return detectAtmosphere(date);

  const fromQuery = new URLSearchParams(window.location.search).get('atmosphere');
  if (isAtmosphereId(fromQuery)) return fromQuery;

  const fromStorage = localStorage.getItem('atmosphere-override');
  if (isAtmosphereId(fromStorage)) return fromStorage;

  return detectAtmosphere(date);
}
