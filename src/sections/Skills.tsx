import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "../components/ui/Section";
import { getSkills, type Nivel } from "../data/skills";

const PIPS: Record<Nivel, number> = { basic: 1, intermediate: 2, advanced: 3 };

/** Tres cubitos: cuántos están llenos indica el nivel. */
function Pips({ nivel }: { nivel: Nivel }) {
  return (
    <span className="flex gap-1" aria-hidden>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-2.5 w-2.5 border border-current ${n <= PIPS[nivel] ? "bg-current" : ""}`} />
      ))}
    </span>
  );
}

export function Skills() {
  const { t } = useTranslation();
  const grupos = useMemo(() => getSkills(t), [t]);

  return (
    <Section id="skills">
      <h2 className="display h-section">{t("navbar.skills")}</h2>

      <div className="mt-14 space-y-16">
        {grupos.map((g) => {
          const largo = g.items.length > 8;
          return (
            <div key={g.id} className="grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2.2fr)]">
              <h3 className="display self-start text-[clamp(2.4rem,4vw,3.8rem)] [overflow-wrap:anywhere]">{g.titulo}</h3>

              <ul
                className={`slab grid border-t-2 border-cube ${
                  largo ? "sm:grid-cols-2 2xl:grid-cols-3" : "sm:grid-cols-1"
                }`}
              >
                {g.items.map((s) => (
                  <li
                    key={s.nombre}
                    className="link-invert flex items-center justify-between gap-4 border-b rule px-4 py-3"
                  >
                    <span className="font-semibold">{s.nombre}</span>
                    {s.nivel ? (
                      <span className="flex shrink-0 items-center gap-3 text-sm opacity-70">
                        {t(`skills.${s.nivel}`)}
                        <Pips nivel={s.nivel} />
                      </span>
                    ) : (
                      <span className="text-right text-sm opacity-70">{s.nota}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
