import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Único momento orquestado del sitio: los cubos empiezan a aparecer sobre la
 * pantalla oscura (escena) y recién después entra el nombre.
 */
export function Hero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  const line = (text: string, delay: number) => (
    <span className="block overflow-hidden pt-[0.08em]">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-end px-[var(--gutter)] pt-[calc(var(--nav-h)+2rem)] pb-[clamp(2rem,6vh,4.5rem)]"
    >
      <h1 className="display text-[26.5vw] md:text-[min(19vw,19rem)] xl:text-[min(17.5vw,19rem)] [overflow-wrap:normal]">
        {line("Ignacio", 1.15)}
        {line("Fonseca", 1.3)}
      </h1>

      <motion.p
        className="slab mt-6 w-full self-end px-5 py-4 text-xl font-medium sm:w-auto sm:max-w-[34ch] sm:text-2xl"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.1 }}
      >
        {t("navbar.title")}
      </motion.p>
    </section>
  );
}
