import type { LucideIcon } from "lucide-react";

/** Identificadores estables de las secciones (se comparten entre idiomas para conservar el #hash al cambiar de idioma). */
export type SectionId = "about" | "services" | "projects" | "stack" | "contact";

export interface NavItem {
  id: SectionId;
  /** Clave de traducción dentro de "Nav". */
  labelKey: "about" | "services" | "projects" | "stack" | "contact";
}

export type SocialNetwork = "email" | "whatsapp" | "linkedin" | "github";

export interface SiteConfig {
  /** Nombre profesional completo, visible en el Hero, footer y datos estructurados. */
  name: string;
  /** Nombre corto para datos estructurados. */
  givenName: string;
  familyName: string;
  brand: string;
  domain: string;
  /** URL absoluta sin barra final. */
  url: string;
  /** Indica si se muestra el badge "Disponible para proyectos remotos". */
  available: boolean;
  /** Año que aparece en el aviso de derechos de autor. */
  copyrightYear: number;
  /** País para los datos estructurados (ISO 3166-1 alfa-2). */
  country: string;
  contact: {
    /** Correo profesional. Vacío = no se muestra. */
    email: string;
    /** Número en formato internacional, solo dígitos (ej. 52 + número a 10 dígitos). Vacío = no se muestra. */
    whatsappNumber: string;
  };
  social: {
    /** URL completa del perfil. Vacío = no se muestra. */
    linkedin: string;
    /** URL completa del perfil. Vacío = no se muestra. */
    github: string;
  };
}

export type ServiceId = "web" | "seo" | "apps";

export interface ServiceDefinition {
  id: ServiceId;
  icon: LucideIcon;
  featured: boolean;
}

export type ProjectId = "fitness" | "seo" | "health" | "templates";
export type ProjectStatus = "active" | "case" | "mvp" | "web";

export interface ProjectImage {
  /** Ruta dentro de /public, por ejemplo "/images/projects/fitness.webp". */
  src: string;
  width: number;
  height: number;
}

export interface ProjectDefinition {
  id: ProjectId;
  icon: LucideIcon;
  status: ProjectStatus;
  /** Tecnologías o herramientas (nombres propios, no se traducen). */
  stack: readonly string[];
  /** Captura real del proyecto. Mientras sea null se muestra un panel informativo. */
  image: ProjectImage | null;
  /** URL pública de demostración. Mientras sea null no se muestra ningún enlace. */
  demoUrl: string | null;
  /** Clases de columna para el Bento Grid en escritorio. */
  layout: string;
}

export type StackGroupId = "development" | "cms" | "workflow";

export interface StackGroup {
  id: StackGroupId;
  icon: LucideIcon;
  items: readonly string[];
  layout: string;
}
