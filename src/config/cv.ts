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
    id: "agency",
    // Clientes atendidos a través de otra empresa: no se nombran ni enlazan
    // hasta tener permiso de la empresa o de los clientes.
    url: null,
    stack: ["WordPress", "SEO de contenidos", "Optimización web", "Resolución de problemas"],
  },
  {
    id: "meson",
    url: "https://mesondelaconcordia.com/",
    stack: ["Next.js", "React", "Tailwind CSS", "JavaScript", "SEO técnico", "Datos estructurados", "Cloudflare"],
  },
] as const;

export type CvExperienceId = (typeof cvExperience)[number]["id"];

/**
 * Orden de proyectos en el CV. "amevar" es una tarjeta propia del CV;
 * el resto reutiliza los proyectos de src/config/content.ts.
 * El proyecto "seo" se presenta en el CV como Copper Delux (con permiso),
 * mientras en el sitio comercial sigue anonimizado.
 */
export const cvProjectOrder: ReadonlyArray<ProjectId | "amevar" | "meson"> = [
  "seo",
  "meson",
  "amevar",
  "templates",
  "health",
  "fitness",
  "weather",
];

/** Enlace público de cada proyecto en el CV. Null = sin enlace (repo privado o trabajo de agencia). */
export const cvProjectLinks: Record<ProjectId | "amevar" | "meson", string | null> = {
  seo: "https://artesaniascopperdelux.com",
  // Restaurante ya cerrado, pero el sitio sigue en línea como evidencia del trabajo.
  meson: "https://mesondelaconcordia.com/",
  amevar: "https://amevar.com",
  fitness: null,
  // TataLu es repo privado: enlazarlo daría 404 a un reclutador. Sin enlace.
  health: null,
  // ClimaMX es repo público: se enlaza como prueba de trabajo.
  weather: "https://github.com/LuisAmezcuaDev/ClimaMX",
  // Clientes de agencia: sin enlace (ni GitHub ni sitios), por decisión de Luis.
  templates: null,
};

/**
 * Stack del CV por enfoque, como lo pidió Luis:
 * 1) WordPress y SEO (enfoque principal actual), 2) desarrollo web y móvil,
 * 3) flujo de trabajo con IA y herramientas.
 * TypeScript va en desarrollo como tecnología en uso, no como dominio:
 * Luis programa en JavaScript.
 */
export const cvStack = {
  wordpressSeo: [
    "WordPress",
    "WooCommerce",
    "Elementor",
    "Rank Math",
    "SEO técnico",
    "SEO de contenidos",
    "Arquitectura de contenidos",
    "Datos estructurados (Schema)",
    "Google Search Console",
    "Google Analytics 4",
    "Google Business Profile",
    "Optimización de velocidad",
  ],
  development: [
    "JavaScript",
    "Next.js",
    "React",
    "React Native",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Firebase / Firestore",
    "TypeScript",
    "Python",
    "Django",
    "HTMX",
    "Kotlin",
  ],
  workflow: [
    "IA aplicada a desarrollo y contenidos",
    "Git",
    "GitHub",
    "Railway",
    "Cloudflare",
    "Render",
    "Postman",
  ],
} as const;
