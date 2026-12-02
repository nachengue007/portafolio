import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "../components/ui/Section";
import { getEstudios, getExperiencia, type Entrada } from "../data/journey";

interface ListaProps {
  titulo: string;
  entradas: Entrada[];
  actual: string;
  abandonado: string;
}

/**
 * Línea de tiempo editorial. Cada nodo codifica estado:
 * rojo = en curso · lleno = completado · hueco = abandonado.
 */
function Linea({ titulo, entradas, actual, abandonado }: ListaProps) {
  return (
    <div className="mt-20 first:mt-14">
      <h2 className="display h-section">{titulo}</h2>

      <ol className="mt-12">
        {entradas.map((e, i) => {
          const enCurso = e.duracion.includes(actual);
          const hueco = e.estado === abandonado;
          const nodo = enCurso ? "bg-red border-red" : hueco ? "border-mute" : "bg-ink border-ink";

          return (
            <li
              key={i}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[minmax(0,1fr)_2rem_minmax(0,2.3fr)] md:gap-x-6"
            >
              <div className="relative row-span-2 md:col-start-2 md:row-span-2">
                <span className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-cube/60" />
                <span className={`absolute top-2 left-1/2 h-4 w-4 -translate-x-1/2 border-2 ${nodo}`} />
              </div>

              <div className="pb-2 md:col-start-1 md:row-start-1 md:pr-2 md:text-right">
                <p className="slab inline-block px-3 py-1 text-xl font-bold tabular-nums md:text-2xl">{e.duracion}</p>
                {e.estado && <p className="slab mt-1 ml-0 inline-block px-3 py-0.5 text-mute md:block">{e.estado}</p>}
              </div>

              <div className="slab mb-14 min-w-0 p-5 md:col-start-3 md:row-span-2 md:row-start-1 md:p-7">
                <h3 className="display text-[clamp(1.45rem,3vw,2.8rem)] leading-[0.95] [overflow-wrap:break-word]">
                  {e.nombre}
                </h3>
                <p className="mt-3 text-xl font-semibold">{e.titulo}</p>
                <p className="mt-3 max-w-[62ch] text-mute">{e.descripcion}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.aptitudes.map((a) => (
                    <li key={a} className="border rule px-2.5 py-1 text-sm">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Education() {
  const { t } = useTranslation();
  const experiencia = useMemo(() => getExperiencia(t), [t]);
  const estudios = useMemo(() => getEstudios(t), [t]);
  const actual = t("month.cur");
  const abandonado = t("education.status_abandoned");

  return (
    <Section id="education">
      <Linea titulo={t("education.experience")} entradas={experiencia} actual={actual} abandonado={abandonado} />
      <Linea titulo={t("education.education")} entradas={estudios} actual={actual} abandonado={abandonado} />
    </Section>
  );
}
