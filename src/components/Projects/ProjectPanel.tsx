import { useTranslation } from "react-i18next";

import type { Proyecto } from "../../data/projects";
import { ProjectGallery } from "./ProjectGallery";

interface Props {
  proyecto: Proyecto;
  index: number;
  total: number;
  ref?: (el: HTMLElement | null) => void;
}

export function ProjectPanel({ proyecto: p, index, total, ref }: Props) {
  const { t } = useTranslation();
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <article
      ref={ref}
      aria-label={p.nombre}
      className="grid w-[min(90vw,1180px)] shrink-0 snap-start border rule bg-surface/95 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex min-w-0 flex-col gap-6 p-6 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <p className="display text-3xl text-mute tabular-nums">
            {pad(index + 1)}/{pad(total)}
          </p>
          <img src={p.image} alt="" className="h-12 w-12 object-contain" loading="lazy" decoding="async" />
        </div>

        <h3 className="display text-[clamp(2.6rem,5vw,5rem)] [overflow-wrap:anywhere]">{p.nombre}</h3>

        <p className="max-w-[52ch] text-mute">{p.descripcion}</p>

        <ul className="flex flex-wrap gap-2">
          {p.tecnologias.map((tec) => (
            <li key={tec} className="border rule px-2.5 py-1 text-sm">
              {tec}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-2">
          {p.url !== "" ? (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-ink bg-ink px-5 py-3 font-bold text-bg transition-colors hover:bg-transparent hover:text-ink"
            >
              {t("project.go")}
            </a>
          ) : (
            <p className="inline-block border-2 border-dashed rule px-5 py-3 font-bold text-mute">{t("project.cs")}</p>
          )}
        </div>
      </div>

      <ProjectGallery screenshots={p.screenshots} icon={p.image} name={p.nombre} />
    </article>
  );
}
