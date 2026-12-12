/** Orden y claves de i18n de las secciones navegables (el footer no aparece en la navbar). */
export const SECCIONES = [
  { id: "home", label: "navbar.home" },
  { id: "about", label: "navbar.about" },
  { id: "skills", label: "navbar.skills" },
  { id: "projects", label: "navbar.projects" },
  { id: "education", label: "navbar.education" },
  { id: "contact", label: "navbar.contact" },
] as const;

export type SeccionId = (typeof SECCIONES)[number]["id"];
