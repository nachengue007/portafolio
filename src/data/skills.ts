import type { TFunction } from "i18next";

export type Nivel = "basic" | "intermediate" | "advanced";

export interface Skill {
  nombre: string;
  /** Nivel con pips (1 = básico, 2 = intermedio, 3 = avanzado). */
  nivel?: Nivel;
  /** Texto libre cuando el dato no es un nivel (idiomas). */
  nota?: string;
}

export interface GrupoSkills {
  id: number;
  titulo: string;
  items: Skill[];
}

export function getSkills(t: TFunction): GrupoSkills[] {
  return [
    {
      id: 0,
      titulo: t("skills.programming"),
      items: [
        { nombre: "C/C++", nivel: "intermediate" },
        { nombre: "C#", nivel: "intermediate" },
        { nombre: ".NET 8 Web Api", nivel: "intermediate" },
        { nombre: "Java", nivel: "intermediate" },
        { nombre: "JavaScript", nivel: "intermediate" },
        { nombre: "PHP", nivel: "intermediate" },
        { nombre: "Python", nivel: "intermediate" },
        { nombre: "SQL", nivel: "intermediate" },
        { nombre: "CSS3", nivel: "basic" },
        { nombre: "MS SQL Server 2022", nivel: "intermediate" },
        { nombre: "MySQL", nivel: "basic" },
        { nombre: "PostgreSQL", nivel: "intermediate" },
        { nombre: "GameMaker: Studio 1.4", nivel: "advanced" },
        { nombre: "GameMaker 2025", nivel: "intermediate" },
        { nombre: "React", nivel: "intermediate" },
        { nombre: "Tailwind CSS", nivel: "basic" },
        { nombre: "Django", nivel: "basic" },
        { nombre: "Next.js", nivel: "intermediate" },
        { nombre: "Docker", nivel: "basic" },
        { nombre: "Rust", nivel: "intermediate" },
        { nombre: "Postman", nivel: "intermediate" },
        { nombre: "Bruno API Client", nivel: "intermediate" },
      ],
    },
    {
      id: 1,
      titulo: t("skills.office"),
      items: [
        { nombre: "Microsoft Excel", nivel: "intermediate" },
        { nombre: "Microsoft Word", nivel: "intermediate" },
        { nombre: "Microsoft PowerPoint", nivel: "intermediate" },
        { nombre: "LibreOffice Calc", nivel: "intermediate" },
        { nombre: "LibreOffice Write", nivel: "intermediate" },
      ],
    },
    {
      id: 2,
      titulo: t("skills.other"),
      items: [
        { nombre: "SAP", nivel: "basic" },
        { nombre: t("skills.english_tech"), nivel: "intermediate" },
        { nombre: t("skills.pc"), nivel: "intermediate" },
        { nombre: t("skills.boards"), nivel: "basic" },
      ],
    },
    {
      id: 3,
      titulo: t("skills.lang"),
      items: [
        { nombre: t("skills.spanish"), nota: t("skills.spanish_text") },
        { nombre: t("skills.english"), nota: t("skills.english_text") },
        { nombre: t("skills.german"), nota: t("skills.learning") },
      ],
    },
  ];
}
