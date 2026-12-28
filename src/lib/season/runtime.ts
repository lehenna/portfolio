import {
  LIGHT_CLUSTERS,
  LIGHT_COLORS,
  LIGHT_COUNT,
  LEAF_COLORS,
  atmosphereMeta,
} from './meta';
import { resolveAtmosphere } from './detect';
import type { AtmosphereId } from './types';

function rand(min: number, span: number): number {
  return min + Math.random() * span;
}

function clearLayer(root: HTMLElement, selector: string): HTMLElement | null {
  const layer = root.querySelector<HTMLElement>(selector);
  if (!layer) return null;
  layer.replaceChildren();
  return layer;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function spawnLights(root: HTMLElement, atmosphere: AtmosphereId): void {
  const layer = clearLayer(root, '[data-layer="lights"]');
  if (!layer) return;
  if (!atmosphereMeta[atmosphere].lights) return;

  const frag = document.createDocumentFragment();

  for (let i = 0; i < LIGHT_COUNT; i++) {
    const cluster = LIGHT_CLUSTERS[i % LIGHT_CLUSTERS.length]!;
    const el = document.createElement('span');
    el.className = 'seasonal-light';
    el.style.setProperty('--x', `${rand(cluster.xMin, cluster.xMax - cluster.xMin).toFixed(1)}%`);
    el.style.setProperty('--y', `${rand(cluster.yMin, cluster.yMax - cluster.yMin).toFixed(1)}%`);
    el.style.setProperty('--size', `${rand(5, 5).toFixed(1)}px`);
    el.style.setProperty('--color', LIGHT_COLORS[i % LIGHT_COLORS.length]!);
    el.style.setProperty('--twinkle', `${rand(1.8, 2.2).toFixed(1)}s`);
    el.style.setProperty('--delay', `${(-Math.random() * 3).toFixed(1)}s`);
    frag.appendChild(el);
  }

  layer.appendChild(frag);
}

export function spawnParticles(root: HTMLElement, atmosphere: AtmosphereId): void {
  const layer = clearLayer(root, '[data-layer="particles"]');
  if (!layer) return;
  if (prefersReducedMotion()) return;

  const profile = atmosphereMeta[atmosphere].particles;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < profile.count; i++) {
    const el = document.createElement('span');
    el.className = 'seasonal-particle';
    el.style.setProperty('--x', `${(Math.random() * 100).toFixed(1)}%`);
    el.style.setProperty('--size', `${rand(profile.sizeMin, profile.sizeRange).toFixed(1)}px`);
    el.style.setProperty('--opacity', `${rand(profile.opacityMin, profile.opacityRange).toFixed(2)}`);
    el.style.setProperty('--duration', `${rand(6, 11).toFixed(1)}s`);
    el.style.setProperty('--delay', `${(-Math.random() * 12).toFixed(1)}s`);
    el.style.setProperty('--drift', `${((Math.random() - 0.5) * profile.driftSpan).toFixed(0)}px`);

    if (atmosphere === 'autumn') {
      el.style.setProperty('--leaf', LEAF_COLORS[i % LEAF_COLORS.length]!);
    }

    frag.appendChild(el);
  }

  layer.appendChild(frag);
}

export function applyAtmosphere(rootId = 'seasonal-atmosphere'): void {
  const root = document.getElementById(rootId);
  if (!root) return;

  const atmosphere = resolveAtmosphere();
  root.dataset.atmosphere = atmosphere;
  document.documentElement.dataset.atmosphere = atmosphere;

  spawnParticles(root, atmosphere);
  spawnLights(root, atmosphere);
  root.classList.add('is-ready');
}
