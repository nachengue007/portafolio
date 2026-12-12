import { useTranslation } from "react-i18next";

const LENGUAJES = [
  { code: "es", name: "Español", short: "ES" },
  { code: "en", name: "English", short: "EN" },
] as const;

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const change = (code: string) => {
    i18n.changeLanguage(code);
    document.documentElement.lang = code;
  };

  return (
    <div role="group" aria-label="Language" className="flex border rule">
      {LENGUAJES.map((l) => {
        const on = i18n.language.startsWith(l.code);
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-label={l.name}
            aria-pressed={on}
            onClick={() => change(l.code)}
            className={`h-8 min-w-9 cursor-pointer px-2 text-sm font-bold ${
              on ? "bg-ink text-bg" : "link-invert text-mute"
            }`}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
