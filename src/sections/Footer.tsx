import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { getRedes } from "../data/socials";

export function Footer() {
  const { t } = useTranslation();
  const redes = useMemo(() => getRedes(t), [t]);
  const html = (key: string) => ({ __html: t(key) });

  return (
    <footer id="footer" className="slab border-t-2 border-cube px-[var(--gutter)] py-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
        <div>
          <h2 className="display mb-5 text-3xl">{t("navbar.aboutPortafolio")}</h2>
          <div className="gap-x-10 text-sm leading-relaxed text-mute md:columns-2">
            <p className="mb-4 break-inside-avoid" dangerouslySetInnerHTML={html("aboutPortafolio.text1")} />
            <p className="mb-4 break-inside-avoid" dangerouslySetInnerHTML={html("aboutPortafolio.text2")} />
            <p className="mb-4 break-inside-avoid" dangerouslySetInnerHTML={html("aboutPortafolio.text3")} />
            <p className="mb-4 break-inside-avoid" dangerouslySetInnerHTML={html("aboutPortafolio.text4")} />
          </div>
        </div>

        <ul className="flex flex-wrap content-start gap-3 lg:justify-end">
          {redes.map((r) => (
            <li key={r.id}>
              <a
                href={r.url}
                target={r.id === "email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={r.nombre}
                title={r.nombre}
                className="link-invert group flex h-12 w-12 items-center justify-center border rule"
              >
                <img
                  src={r.image}
                  alt=""
                  className="h-6 w-6 object-contain group-hover:invert group-focus-visible:invert"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
