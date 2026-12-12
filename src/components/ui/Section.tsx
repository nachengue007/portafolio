import type { ReactNode } from "react";

interface Props {
  id: string;
  className?: string;
  /** Sin padding horizontal: el contenido llega al borde (carrusel de proyectos). */
  bleed?: boolean;
  children: ReactNode;
}

export function Section({ id, className = "", bleed = false, children }: Props) {
  return (
    <section
      id={id}
      className={`relative py-[clamp(5rem,13vh,9.5rem)] ${bleed ? "" : "px-[var(--gutter)]"} ${className}`}
    >
      {children}
    </section>
  );
}
