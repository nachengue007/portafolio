import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "../components/ui/Section";
import { EMAIL, getRedes } from "../data/socials";

export function Contact() {
  const { t } = useTranslation();
  const otras = useMemo(() => getRedes(t).filter((r) => r.id !== "email"), [t]);

  return (
    <Section id="contact" className="flex min-h-svh flex-col justify-center">
      <h2 className="display h-section">{t("navbar.contact")}</h2>

      <a
        href={`mailto:${EMAIL}`}
        className="link-invert slab mt-10 block w-fit max-w-full px-4 py-3 text-[clamp(1.5rem,6.3vw,6.2rem)] leading-none font-extrabold [font-stretch:62%] break-all"
      >
        {EMAIL}
      </a>
      <p className="slab mt-3 w-fit px-4 py-2 text-mute">{t("navbar.socials.email")}</p>

      <ul className="slab mt-14 max-w-3xl border-t-2 border-cube">
        {otras.map((r) => (
          <li key={r.id} className="border-b rule">
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-invert group flex items-center gap-4 px-4 py-4 text-lg font-semibold sm:text-xl"
            >
              <img
                src={r.image}
                alt=""
                className="h-7 w-7 shrink-0 object-contain group-hover:invert group-focus-visible:invert"
              />
              {r.nombre}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
