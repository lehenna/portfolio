import type { AtmosphereId, AtmosphereMeta, LightCluster } from './types';

export const ATMOSPHERE_IDS: AtmosphereId[] = [
  'spring',
  'summer',
  'autumn',
  'halloween',
  'christmas',
  'winter',
];

export const atmosphereMeta: Record<AtmosphereId, AtmosphereMeta> = {
  spring: {
    labelEs: 'Primavera',
    labelEn: 'Spring',
    particles: { count: 42, sizeMin: 9, sizeRange: 13, driftSpan: 140, opacityMin: 0.58, opacityRange: 0.38 },
  },
  summer: {
    labelEs: 'Verano',
    labelEn: 'Summer',
    particles: { count: 34, sizeMin: 9, sizeRange: 13, driftSpan: 140, opacityMin: 0.58, opacityRange: 0.38 },
  },
  autumn: {
    labelEs: 'Otoño',
    labelEn: 'Autumn',
    particles: { count: 38, sizeMin: 9, sizeRange: 13, driftSpan: 140, opacityMin: 0.58, opacityRange: 0.38 },
  },
  halloween: {
    labelEs: 'Halloween',
    labelEn: 'Halloween',
    particles: { count: 26, sizeMin: 14, sizeRange: 16, driftSpan: 140, opacityMin: 0.58, opacityRange: 0.38 },
  },
  christmas: {
    labelEs: 'Navidad',
    labelEn: 'Christmas',
    particles: { count: 56, sizeMin: 12, sizeRange: 16, driftSpan: 100, opacityMin: 0.78, opacityRange: 0.22 },
    lights: true,
  },
  winter: {
    labelEs: 'Invierno',
    labelEn: 'Winter',
    particles: { count: 52, sizeMin: 12, sizeRange: 16, driftSpan: 100, opacityMin: 0.78, opacityRange: 0.22 },
  },
};

export const LEAF_COLORS = ['#ea580c', '#c2410c', '#b45309', '#dc2626', '#a16207', '#9a3412', '#f97316'];

export const LIGHT_COLORS = ['#ef4444', '#22c55e', '#fbbf24', '#38bdf8', '#f472b6', '#a78bfa'];

/** Clusters laterales bajos: luces cerca de los árboles, lejos del navbar. */
export const LIGHT_CLUSTERS: LightCluster[] = [
  { xMin: 2, xMax: 22, yMin: 48, yMax: 88 },
  { xMin: 78, xMax: 98, yMin: 48, yMax: 88 },
  { xMin: 8, xMax: 28, yMin: 72, yMax: 96 },
  { xMin: 72, xMax: 92, yMin: 72, yMax: 96 },
];

export const LIGHT_COUNT = 16;

export function isSnowAtmosphere(id: AtmosphereId): boolean {
  return id === 'christmas' || id === 'winter';
}
