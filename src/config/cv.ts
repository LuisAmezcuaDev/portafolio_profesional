import type { ProjectId } from "@/types";

/**
 * Datos del CV profesional (cv.amevar.com).
 * Los textos traducibles viven en /messages/{es,en}.json bajo el namespace "Cv",
 * con la misma clave (id). Aquí solo va la estructura y los enlaces.
 *
 * PENDIENTE de confirmar por Luis antes de publicar:
 * - Fechas de inicio de AMEVAR y del trabajo con Copper Delux.
 * - Institución, año de egreso y titulación de la Ingeniería en TIC.
 * - Nivel de inglés defendible en entrevista.
 * - Modalidad buscada para empleo (hoy se muestra "Remoto", como en el sitio comercial).
 */

export const cvExperience = [
  {
    id: "copper",
    /** Permiso del dueño confirmado por Luis el 2026-12-20 para nombrarla y enlazarla. */
    url: "https://artesaniascopperdelux.com",
    stack: ["WordPress", "WooCommerce", "Elementor", "Rank Math", "Google Search Console", "GA4"],
  },
  {
    id: "amevar",
    url: "https://amevar.com",
    stack: ["Next.js", "JavaScript", "WordPress", "WooCommerce", "SEO técnico"],
  },
] as const;

export type CvExperienceId = (typeof cvExperience)[number]["id"];

/**
 * Orden de proyectos en el CV. "amevar" es una tarjeta propia del CV;
 * el resto reutiliza los proyectos de src/config/content.ts.
 * El proyecto "seo" se presenta en el CV como Copper Delux (con permiso),
 * mientras en el sitio comercial sigue anonimizado.
 */
export const cvProjectOrder: ReadonlyArray<ProjectId | "amevar"> = [
  "seo",
  "amevar",
  "fitness",
  "health",
  "weather",
  "templates",
];

/** Enlace público de cada proyecto en el CV. Null = se enlaza el perfil de GitHub. */
export const cvProjectLinks: Record<ProjectId | "amevar", string | null> = {
  seo: "https://artesaniascopperdelux.com",
  amevar: "https://amevar.com",
  fitness: null,
  health: null,
  weather: null,
  templates: null,
};

/** Stack del CV, ordenado por nivel real: principal vs. en uso en proyectos. */
export const cvStack = {
  primary: [
    "JavaScript",
    "HTML5",
    "CSS3",
    "WordPress",
    "WooCommerce",
    "Rank Math",
    "Google Search Console",
    "Google Analytics 4",
    "Git",
    "GitHub",
  ],
  // TypeScript va aquí, no en principal: Luis programa en JavaScript y lo usa
  // dentro de proyectos Next.js. Declararlo como dominio no se sostiene en entrevista.
  inUse: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "TypeScript",
    "Python",
    "Django",
    "HTMX",
    "Kotlin",
    "Elementor",
    "Google Business Profile",
    "Railway",
    "Render",
    "Postman",
  ],
} as const;
