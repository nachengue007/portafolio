import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { SECCIONES } from "../data/sections";
import { useActiveSection } from "../hooks/useActiveSection";
import { LanguageToggle } from "./ui/LanguageToggle";

const IDS = SECCIONES.map((s) => s.id);

export function Navbar() {
  const { t } = useTranslation();
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b rule"
      style={{ height: "var(--nav-h)", background: "rgb(16 17 20 / 0.9)" }}
    >
      <nav className="flex h-full items-center justify-between gap-4 px-[var(--gutter)]" aria-label="Principal">
        <a href="#home" className="display shrink-0 text-2xl" onClick={() => setOpen(false)}>
          Ignacio Fonseca
        </a>

        <ul className="hidden items-stretch self-stretch lg:flex">
          {SECCIONES.slice(1).map((s) => {
            const on = active === s.id;
            return (
              <li key={s.id} className="relative flex">
                <a
                  href={`#${s.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`link-invert flex items-center px-4 text-sm font-semibold ${on ? "text-ink" : "text-mute"}`}
                >
                  {t(s.label)}
                </a>
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-red"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <button
            type="button"
            className="link-invert flex h-8 w-9 cursor-pointer flex-col items-center justify-center gap-1 border rule lg:hidden"
            aria-label={t("ui.menu")}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-4 bg-current ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div
        id="menu-movil"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b rule bg-bg lg:hidden"
      >
        <ul className="px-[var(--gutter)] py-2">
          {SECCIONES.map((s) => (
            <li key={s.id} className="border-b rule last:border-b-0">
              <a
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === s.id ? "true" : undefined}
                className={`link-invert display flex items-center gap-3 py-3 text-3xl sm:text-4xl ${
                  active === s.id ? "text-ink" : "text-mute"
                }`}
              >
                <span className={`h-3 w-3 ${active === s.id ? "bg-red" : "border border-current"}`} />
                {t(s.label)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
