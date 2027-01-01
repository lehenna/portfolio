/*
 * One-circle minigame: the ring closes in and you press when it touches the edge.
 * Without presses it stops on its own after a few rounds.
 */
const BEAT_MS = 900;
const BEATS = 4;
const GREAT_MS = 90;
const GOOD_MS = 180;

export function initRhythm(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-hit]');
  const ring = root.querySelector<HTMLElement>('[data-ring]');
  const judgement = root.querySelector<HTMLElement>('[data-judgement]');
  const combo = root.querySelector<HTMLElement>('[data-combo]');
  if (!button || !ring || !judgement || !combo) return;

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let beat: Animation | undefined;
  let streak = 0;

  const show = (text: string, next: number) => {
    streak = next;
    judgement.textContent = text;
    combo.textContent = String(streak);
  };

  const start = () => {
    beat?.cancel();
    beat = ring.animate(
      [
        { transform: 'scale(2)', opacity: 0.2 },
        { transform: 'scale(1)', opacity: 1 },
      ],
      { duration: BEAT_MS, iterations: BEATS },
    );
  };

  const hit = () => {
    // With reduced motion there is no rhythm to follow: every press counts.
    if (calm.matches) return show(root.dataset.great ?? '', streak + 1);
    if (beat?.playState !== 'running') return start();

    const phase = Number(beat.currentTime ?? 0) % BEAT_MS;
    const error = Math.min(phase, BEAT_MS - phase);
    start();
    if (error <= GREAT_MS) return show(root.dataset.great ?? '', streak + 1);
    if (error <= GOOD_MS) return show(root.dataset.good ?? '', streak + 1);
    show(root.dataset.miss ?? '', 0);
  };

  // pointerdown answers at the moment of the tap; click is left for the keyboard.
  button.addEventListener('pointerdown', hit);
  button.addEventListener('click', (event) => {
    if (event.detail === 0) hit();
  });
}
