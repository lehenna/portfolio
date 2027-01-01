import { detectSeason } from '@sillarui/core';
import { ATMOSPHERE_IDS } from './meta';
import { pickAtmosphere } from './resolve';
import type { ActiveAtmosphere, AtmosphereId } from './types';

export const STORAGE_KEY = 'atmosphere-override';

/** Each atmosphere's dates are Sillar UI's default rules. */
export function detectAtmosphere(date: Date = new Date()): AtmosphereId {
  return (detectSeason(date) as AtmosphereId | undefined) ?? 'winter';
}

export function readStoredAmbiance(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    // Blocked storage: the date decides.
    console.warn('Saved ambiance not readable', error);
    return null;
  }
}

export function resolveAtmosphere(date: Date = new Date()): ActiveAtmosphere {
  const query = new URLSearchParams(window.location.search).get('atmosphere');
  return pickAtmosphere(query, readStoredAmbiance(), ATMOSPHERE_IDS, detectAtmosphere(date)) as ActiveAtmosphere;
}
