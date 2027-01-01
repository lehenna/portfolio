import { watchTheme } from '@sillarui/core';
import { LIGHT_CLUSTERS, LIGHT_COLORS, LIGHT_COUNT, LEAF_COLORS, atmosphereMeta } from './meta';
import { readStoredAmbiance, resolveAtmosphere, STORAGE_KEY } from './detect';
import type { ActiveAtmosphere, AmbianceChoice, AtmosphereId } from './types';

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
  if (document.documentElement.dataset.motion === 'minimal') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function spawnLights(root: HTMLElement, atmosphere: AtmosphereId): void {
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
    el.style.setProperty('--size', `${rand(6, 6).toFixed(1)}px`);
    el.style.setProperty('--color', LIGHT_COLORS[i % LIGHT_COLORS.length]!);
    el.style.setProperty('--twinkle', `${rand(1.8, 2.2).toFixed(1)}s`);
    el.style.setProperty('--delay', `${(-Math.random() * 3).toFixed(1)}s`);
    frag.appendChild(el);
  }

  layer.appendChild(frag);
}

function spawnParticles(root: HTMLElement, atmosphere: AtmosphereId): void {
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
    el.style.setProperty('--duration', `${rand(7, 11).toFixed(1)}s`);
    el.style.setProperty('--delay', `${(-Math.random() * 14).toFixed(1)}s`);
    el.style.setProperty('--drift', `${((Math.random() - 0.5) * profile.driftSpan).toFixed(0)}px`);

    if (atmosphere === 'autumn') {
      el.style.setProperty('--leaf', LEAF_COLORS[i % LEAF_COLORS.length]!);
    }

    frag.appendChild(el);
  }

  layer.appendChild(frag);
}

function paint(root: HTMLElement, atmosphere: ActiveAtmosphere): void {
  document.documentElement.dataset.atmosphere = atmosphere;
  if (atmosphere === 'none') {
    clearLayer(root, '[data-layer="particles"]');
    clearLayer(root, '[data-layer="lights"]');
    return;
  }
  spawnParticles(root, atmosphere);
  spawnLights(root, atmosphere);
}

function saveChoice(choice: AmbianceChoice): void {
  try {
    if (choice === 'auto') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch (error) {
    // Blocked storage: the choice lasts until the page is left.
    console.warn('Ambiance not saved', error);
  }
}

/** The `?atmosphere=` preview would override a newer choice on reload. */
function dropPreviewParam(): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('atmosphere')) return;
  url.searchParams.delete('atmosphere');
  window.history.replaceState(null, '', url);
}

function checkRadio(): void {
  const preview = new URLSearchParams(window.location.search).get('atmosphere');
  const value = preview ?? readStoredAmbiance() ?? 'auto';
  const radio = document.querySelector<HTMLInputElement>(`input[name="ambiance"][value="${CSS.escape(value)}"]`);
  if (radio) radio.checked = true;
}

export function initAtmosphere(rootId = 'seasonal-atmosphere'): void {
  const root = document.getElementById(rootId);
  if (!root) return;

  paint(root, resolveAtmosphere());
  checkRadio();
  root.classList.add('is-ready');

  document.addEventListener('change', (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement) || field.name !== 'ambiance') return;
    dropPreviewParam();
    saveChoice(field.value as AmbianceChoice);
    paint(root, field.value === 'auto' ? resolveAtmosphere() : (field.value as ActiveAtmosphere));
  });

  // Motion preference changes add or remove the falling particles.
  let reduced = prefersReducedMotion();
  watchTheme(() => {
    if (reduced === prefersReducedMotion()) return;
    reduced = !reduced;
    paint(root, resolveAtmosphere());
  });

  document.addEventListener('visibilitychange', () => {
    root.classList.toggle('is-paused', document.hidden);
  });

  const canopy = document.querySelector('[data-season-canopy]');
  if (!canopy) return;
  new IntersectionObserver(([entry]) => {
    canopy.classList.toggle('is-paused', !entry?.isIntersecting);
  }).observe(canopy);
}
