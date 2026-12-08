import type { NavItem } from "@/types";

/** Navegación principal: secciones de la página de inicio y páginas propias (Precios). */
export const mainNavigation: readonly NavItem[] = [
  { kind: "section", id: "about", labelKey: "about" },
  { kind: "section", id: "services", labelKey: "services" },
  { kind: "page", page: "pricing", labelKey: "pricing" },
  { kind: "section", id: "projects", labelKey: "projects" },
  { kind: "section", id: "faq", labelKey: "faq" },
  { kind: "section", id: "contact", labelKey: "contact" },
];
