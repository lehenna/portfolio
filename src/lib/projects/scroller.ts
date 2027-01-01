/*
 * The project row has two modes. By default it scrolls sideways with the native
 * gesture, even without JavaScript. With a mouse and a wide screen the section is
 * pinned: scrolling down the page, dragging or the horizontal wheel move the row.
 */
const PINNED_QUERY = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const DRAG_THRESHOLD = 6;

const byId = (id: string) => document.getElementById(id);

export function initProjectsScroller() {
  const stage = byId('projects-scroll-stage');
  const sticky = byId('projects-sticky');
  const viewport = byId('projects-viewport');
  const track = byId('projects-track');
  const progressBar = byId('projects-progress-bar');
  if (!stage || !sticky || !viewport || !track || !progressBar) return;

  const media = window.matchMedia(PINNED_QUERY);
  const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-project-card]'));
  let overflow = 0;

  const pinned = () => stage.hasAttribute('data-pinned');
  const scrollPage = (top: number) => window.scrollBy({ top, behavior: 'instant' });
  const setProgress = (progress: number) => {
    progressBar.style.transform = `scaleX(${progress})`;
  };

  const syncPinned = () => {
    if (!pinned()) return;
    if (overflow <= 0) {
      track.style.transform = '';
      setProgress(0);
      return;
    }
    const progress = Math.min(Math.max(-stage.getBoundingClientRect().top / overflow, 0), 1);
    track.style.transform = `translate3d(${-progress * overflow}px, 0, 0)`;
    setProgress(progress);
  };

  const syncNative = () => {
    if (pinned()) return;
    const max = viewport.scrollWidth - viewport.clientWidth;
    setProgress(max > 0 ? viewport.scrollLeft / max : 0);
  };

  const layout = () => {
    stage.toggleAttribute('data-pinned', media.matches);
    if (!media.matches) {
      overflow = 0;
      stage.style.height = '';
      track.style.transform = '';
      syncNative();
      return;
    }
    viewport.scrollLeft = 0;
    overflow = Math.max(track.scrollWidth - window.innerWidth, 0);
    stage.style.height = overflow > 0 ? `${window.innerHeight + overflow}px` : '';
    syncPinned();
  };

  const filter = (selected: HTMLButtonElement) => {
    // Sillar UI toggles the pressed chip; here only one can stay active.
    for (const button of filters) button.setAttribute('aria-pressed', String(button === selected));
    for (const card of cards) {
      const match = selected.dataset.all === 'true' || card.dataset.category === selected.dataset.filter;
      card.classList.toggle('hidden', !match);
    }
    viewport.scrollLeft = 0;
    // With fewer cards the section shrinks: go back to its start so we are not left outside.
    requestAnimationFrame(() => {
      layout();
      if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ behavior: 'instant' });
    });
  };

  // Tabbing to a card that is out of view scrolls the page until it shows.
  const revealFocused = (event: FocusEvent) => {
    if (!pinned() || overflow <= 0) return;

    const target = event.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;

    const card = target.closest<HTMLElement>('[data-project-card]');
    if (!card) return;

    const { left, right } = card.getBoundingClientRect();
    if (left >= 0 && right <= window.innerWidth) return;

    // The browser moves the section on focus; only the page should scroll.
    sticky.scrollLeft = 0;
    viewport.scrollLeft = 0;
    const first = cards.find((item) => !item.classList.contains('hidden'));
    const progress = Math.min((card.offsetLeft - (first?.offsetLeft ?? 0)) / overflow, 1);
    const top = window.scrollY + stage.getBoundingClientRect().top;
    window.scrollTo({ top: top + progress * overflow, behavior: 'instant' });
  };

  // Dragging with the mouse equals scrolling the page by the same amount.
  let dragFrom: number | null = null;
  let dragged = false;

  const startDrag = (event: PointerEvent) => {
    if (!pinned() || event.button !== 0 || event.pointerType !== 'mouse') return;
    dragFrom = event.clientX;
    dragged = false;
  };

  const drag = (event: PointerEvent) => {
    if (dragFrom === null) return;
    const delta = dragFrom - event.clientX;
    if (!dragged && Math.abs(delta) < DRAG_THRESHOLD) return;
    dragged = true;
    dragFrom = event.clientX;
    viewport.setAttribute('data-dragging', '');
    scrollPage(delta);
  };

  const endDrag = () => {
    dragFrom = null;
    viewport.removeAttribute('data-dragging');
  };

  // Releasing after a drag must not open the card or follow a link.
  const swallowClick = (event: MouseEvent) => {
    if (!dragged) return;
    dragged = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const wheel = (event: WheelEvent) => {
    if (!pinned() || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    scrollPage(event.deltaX);
  };

  for (const button of filters) button.addEventListener('sl-change', () => filter(button));
  track.addEventListener('focusin', revealFocused);
  viewport.addEventListener('pointerdown', startDrag);
  viewport.addEventListener('dragstart', (event) => event.preventDefault());
  viewport.addEventListener('click', swallowClick, { capture: true });
  viewport.addEventListener('scroll', syncNative, { passive: true });
  window.addEventListener('pointermove', drag, { passive: true });
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  sticky.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('scroll', syncPinned, { passive: true });
  window.addEventListener('resize', layout, { passive: true });
  layout();
}
