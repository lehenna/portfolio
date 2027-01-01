/*
 * La fila de proyectos tiene dos modos. Por omisión se desplaza de lado con el
 * gesto nativo, también sin JavaScript. Con ratón y pantalla ancha la sección se
 * fija: bajar por la página, arrastrar o la rueda horizontal mueven la fila.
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
    // Sillar UI alterna el chip pulsado; aquí solo uno puede quedar activo.
    for (const button of filters) button.setAttribute('aria-pressed', String(button === selected));
    for (const card of cards) {
      const match = selected.dataset.all === 'true' || card.dataset.category === selected.dataset.filter;
      card.classList.toggle('hidden', !match);
    }
    viewport.scrollLeft = 0;
    // Con menos tarjetas la sección encoge: se vuelve a su inicio para no quedar fuera.
    requestAnimationFrame(() => {
      layout();
      if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ behavior: 'instant' });
    });
  };

  // Al tabular hasta una tarjeta fuera de la vista, la página baja hasta mostrarla.
  const revealFocused = (event: FocusEvent) => {
    if (!pinned() || overflow <= 0) return;

    const target = event.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;

    const card = target.closest<HTMLElement>('[data-project-card]');
    if (!card) return;

    const { left, right } = card.getBoundingClientRect();
    if (left >= 0 && right <= window.innerWidth) return;

    // El navegador mueve la sección al enfocar; solo debe desplazarse la página.
    sticky.scrollLeft = 0;
    viewport.scrollLeft = 0;
    const first = cards.find((item) => !item.classList.contains('hidden'));
    const progress = Math.min((card.offsetLeft - (first?.offsetLeft ?? 0)) / overflow, 1);
    const top = window.scrollY + stage.getBoundingClientRect().top;
    window.scrollTo({ top: top + progress * overflow, behavior: 'instant' });
  };

  // Arrastrar con el ratón equivale a desplazar la página lo mismo.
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

  // Soltar tras arrastrar no debe abrir la tarjeta ni seguir un enlace.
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
