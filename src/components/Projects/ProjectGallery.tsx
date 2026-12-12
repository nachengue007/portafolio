import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface Props {
  screenshots: string[];
  icon: string;
  name: string;
}

/** Galería de capturas. Misma lógica que el diálogo original: índice circular + dirección del deslizamiento. */
export function ProjectGallery({ screenshots, icon, name }: Props) {
  const { t } = useTranslation();
  const [{ index, direction }, setState] = useState({ index: 0, direction: 0 });

  // Sin capturas: el ícono del proyecto ocupa el lugar, como un bloque de la Memory Card.
  if (screenshots.length === 0) {
    return (
      <div className="flex min-h-64 items-center justify-center border-t rule bg-bg/85 p-10 md:border-t-0 md:border-l">
        <img src={icon} alt={name} className="h-40 w-40 object-contain" loading="lazy" decoding="async" />
      </div>
    );
  }

  const total = screenshots.length;
  const next = () => setState((s) => ({ index: (s.index + 1) % total, direction: 1 }));
  const prev = () => setState((s) => ({ index: s.index === 0 ? total - 1 : s.index - 1, direction: -1 }));

  return (
    <div className="flex min-w-0 flex-col border-t rule bg-bg/85 md:border-t-0 md:border-l">
      <div className="relative aspect-[16/10] overflow-hidden">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={index}
            src={screenshots[index]}
            alt={`Screenshot ${index + 1}`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain"
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 60 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
          />
        </AnimatePresence>
      </div>

      <div className="flex items-stretch justify-between border-t rule">
        <span className="flex items-center px-4 text-sm tabular-nums text-mute">
          {index + 1} / {total}
        </span>
        {total > 1 && (
          <div className="flex">
            <button
              type="button"
              onClick={prev}
              aria-label={t("ui.prev")}
              className="link-invert h-12 w-12 cursor-pointer border-l rule text-xl"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("ui.next")}
              className="link-invert h-12 w-12 cursor-pointer border-l rule text-xl"
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
