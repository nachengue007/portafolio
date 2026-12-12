/**
 * Estado compartido entre el DOM y la escena 3D.
 * Vive fuera de React a propósito: el scroll y el mouse cambian decenas de
 * veces por segundo y no deben provocar renders de componentes.
 */
type Listener = () => void;

export const scrollStore = {
  /** 0 arriba de todo, 1 al final de la página. */
  progress: 0,
  /** Mouse normalizado en [-1, 1]. */
  pointerX: 0,
  pointerY: 0,
  listeners: new Set<Listener>(),
};

function notify() {
  scrollStore.listeners.forEach((fn) => fn());
}

export function subscribeScroll(fn: Listener): () => void {
  scrollStore.listeners.add(fn);
  return () => {
    scrollStore.listeners.delete(fn);
  };
}

function measure() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? window.scrollY / max : 0;
  const next = Math.min(1, Math.max(0, p));
  if (next !== scrollStore.progress) {
    scrollStore.progress = next;
    notify();
  }
}

export function startTracking(): () => void {
  measure();

  const onScroll = () => measure();
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    scrollStore.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });

  // El alto de la página cambia al cargar imágenes o cambiar de idioma.
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("pointermove", onPointer);
    ro.disconnect();
  };
}
