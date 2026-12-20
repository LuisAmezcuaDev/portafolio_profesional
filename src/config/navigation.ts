import type { NavItem } from "@/types";

/** Secciones de la single page del CV (cv.amevar.com). Los ids son anclas compartidas entre idiomas. */
export const cvNavigation = [
  { id: "perfil", labelKey: "profile" },
  { id: "experiencia", labelKey: "experience" },
  { id: "proyectos", labelKey: "projects" },
  { id: "stack", labelKey: "stack" },
  { id: "educacion", labelKey: "education" },
  { id: "contacto", labelKey: "contact" },
] as const;

export type CvSectionId = (typeof cvNavigation)[number]["id"];

/** Navegación principal: secciones de la página de inicio y páginas propias (Precios). */
export const mainNavigation: readonly NavItem[] = [
  { kind: "section", id: "about", labelKey: "about" },
  { kind: "section", id: "services", labelKey: "services" },
  { kind: "page", page: "pricing", labelKey: "pricing" },
  { kind: "section", id: "projects", labelKey: "projects" },
  { kind: "section", id: "faq", labelKey: "faq" },
  { kind: "section", id: "contact", labelKey: "contact" },
];
