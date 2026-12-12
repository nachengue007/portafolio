import { useTranslation } from "react-i18next";

import { Section } from "../components/ui/Section";

export function About() {
  const { t } = useTranslation();
  const html = (key: string) => ({ __html: t(key) });

  return (
    <Section id="about">
      <h2 className="display h-section">{t("navbar.about")}</h2>

      <div className="mt-12 grid gap-x-8 gap-y-8 md:grid-cols-12">
        <p
          className="slab p-5 text-[clamp(1.5rem,3.1vw,3rem)] leading-[1.14] font-semibold tracking-[-0.01em] text-mute md:col-span-10 md:p-8 lg:col-span-9"
          dangerouslySetInnerHTML={html("about.text1")}
        />

        <p
          className="slab border-l-4 border-cube p-5 text-[clamp(1.25rem,2vw,1.9rem)] leading-snug font-medium text-mute md:col-span-7 md:col-start-6 md:p-6"
          dangerouslySetInnerHTML={html("about.text2")}
        />

        <p
          className="slab border-t-4 border-cube p-5 text-mute md:col-span-4 md:p-6"
          dangerouslySetInnerHTML={html("about.text3")}
        />
        <p
          className="slab border-t-4 border-cube p-5 text-mute md:col-span-4 md:mt-16 md:p-6"
          dangerouslySetInnerHTML={html("about.text4")}
        />
        <p
          className="slab border-t-4 border-cube p-5 text-mute md:col-span-4 md:mt-8 md:p-6"
          dangerouslySetInnerHTML={html("about.text5")}
        />
      </div>
    </Section>
  );
}
