import type { NavItem } from "@/types";

/** Orden de la navegación principal. Los id coinciden con los id de cada <section>. */
export const mainNavigation: readonly NavItem[] = [
  { id: "about", labelKey: "about" },
  { id: "services", labelKey: "services" },
  { id: "projects", labelKey: "projects" },
  { id: "stack", labelKey: "stack" },
  { id: "contact", labelKey: "contact" },
];
