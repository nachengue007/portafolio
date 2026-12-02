import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { ProjectPanel } from "../components/projects/ProjectPanel";
import { Section } from "../components/ui/Section";
import { getProyectos } from "../data/projects";

/**
 * Catálogo horizontal. Los "slots" de arriba funcionan como el navegador de la
 * Memory Card: un ícono por proyecto, el activo queda resaltado y a color.
 */
export function Projects() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const proyectos = useMemo(() => getProyectos(t), [t]);

  const scroller = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const go = useCallback(
    (i: number) => {
      const sc = scroller.current;
      const el = panels.current[i];
      if (!sc || !el) return;
      const pad = parseFloat(getComputedStyle(sc).paddingLeft) || 0;
      sc.scrollTo({ left: el.offsetLeft - pad, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  // El panel activo es el más cercano al borde izquierdo del carrusel.
  useEffect(() => {
    const sc = scroller.current;
    if (!sc) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const pad = parseFloat(getComputedStyle(sc).paddingLeft) || 0;
      let best = 0;
      let bestDist = Infinity;
      panels.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.abs(el.offsetLeft - pad - sc.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      sc.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Section id="projects" bleed>
      <div className="flex flex-wrap items-end justify-between gap-6 px-[var(--gutter)]">
        <h2 className="display h-section">{t("navbar.projects")}</h2>
        <div className="flex">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label={t("ui.prev")}
            className="link-invert slab h-14 w-14 cursor-pointer border rule text-2xl disabled:cursor-default disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === proyectos.length - 1}
            aria-label={t("ui.next")}
            className="link-invert slab h-14 w-14 cursor-pointer border border-l-0 rule text-2xl disabled:cursor-default disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>

      <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto px-[var(--gutter)]">
        {proyectos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => go(i)}
            title={p.nombre}
            aria-label={p.nombre}
            aria-current={i === active ? "true" : undefined}
            className={`slab flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center border-2 transition-colors ${
              i === active ? "border-ink" : "rule hover:border-mute"
            }`}
          >
            <img
              src={p.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`h-8 w-8 object-contain transition-[filter] ${i === active ? "" : "grayscale opacity-70"}`}
            />
          </button>
        ))}
      </div>

      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={t("navbar.projects")}
        className="no-scrollbar relative mt-6 flex snap-x snap-mandatory scroll-pl-[var(--gutter)] gap-6 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-4"
      >
        {proyectos.map((p, i) => (
          <ProjectPanel
            key={p.id}
            proyecto={p}
            index={i}
            total={proyectos.length}
            ref={(el) => {
              panels.current[i] = el;
            }}
          />
        ))}
        {/* Espacio final para que el último panel pueda alinearse al borde izquierdo. */}
        <div className="w-[calc(100vw-min(90vw,1180px))] shrink-0 max-md:hidden" aria-hidden />
      </div>
    </Section>
  );
}
