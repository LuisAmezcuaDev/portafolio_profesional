import type { LucideIcon } from "lucide-react";

/** Identificadores estables de las secciones (se comparten entre idiomas para conservar el #hash al cambiar de idioma). */
export type SectionId = "about" | "services" | "pricing" | "projects" | "stack" | "faq" | "contact";

export type NavLabelKey = "about" | "services" | "pricing" | "projects" | "stack" | "faq" | "contact";

/** Elemento de navegación: una sección de la página de inicio o una página propia. */
export type NavItem =
  | { kind: "section"; id: SectionId; labelKey: NavLabelKey }
  | { kind: "page"; page: "pricing" | "projects"; labelKey: NavLabelKey };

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

/**
 * websites: páginas web con WordPress (landing y sitio)
 * web: tiendas en línea con WooCommerce (id histórico, se conserva por compatibilidad)
 */
export type ServiceId = "websites" | "web" | "seo" | "apps" | "maintenance";

/** Cómo se presenta la oferta en la página del servicio. */
export type ServiceOffer = "packages" | "plans" | "deliverables";

export interface ServiceDefinition {
  id: ServiceId;
  icon: LucideIcon;
  featured: boolean;
  offer: ServiceOffer;
  /** Proyectos que se muestran como ejemplo en la página del servicio. */
  relatedProjects: readonly ProjectId[];
}

export type ProjectId = "fitness" | "seo" | "health" | "templates" | "weather";

/** Estatus visible en cada proyecto: Completo, Prototipo o En proceso. */
export type ProjectStatus = "completed" | "prototype" | "in-progress";

/** Etiqueta de tipo de proyecto (se traduce en messages, Projects.category). */
export type ProjectCategory = "webApp" | "seoCase" | "web" | "kotlinApp" | "mobileApp";

export interface ProjectImage {
  /** Ruta dentro de /public, por ejemplo "/images/projects/fitness-1.webp". */
  src: string;
  width: number;
  height: number;
}

/**
 * Repositorio del proyecto:
 * - repo: URL exacta del repositorio en GitHub.
 * - profile: aún no hay URL del repo; se enlaza el perfil de GitHub configurado en site.ts.
 * - private: trabajo para cliente sin código público (no se muestra enlace).
 */
export type ProjectRepository = { type: "repo"; url: string } | { type: "profile" } | { type: "private" };

export interface ProjectDefinition {
  id: ProjectId;
  icon: LucideIcon;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Se muestra en la página de inicio (máximo 4). */
  featured: boolean;
  /** Tecnologías o herramientas (nombres propios, no se traducen). */
  stack: readonly string[];
  repository: ProjectRepository;
  /** Capturas reales. La primera se usa como portada. Vacío = panel informativo. */
  screenshots: readonly ProjectImage[];
  /** URL pública de demostración. Mientras sea null no se muestra ningún enlace. */
  demoUrl: string | null;
  /** Servicio relacionado para el CTA de la página del proyecto. */
  relatedService: ServiceId;
}

export type StackGroupId = "development" | "cms" | "workflow";

export interface StackGroup {
  id: StackGroupId;
  icon: LucideIcon;
  items: readonly string[];
  layout: string;
}
