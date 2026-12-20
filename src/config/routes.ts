import type { Locale } from "@/i18n/routing";
import type { ProjectId, ServiceId } from "@/types";

/**
 * URLs públicas traducidas.
 * Este archivo no importa iconos ni componentes para poder usarse también en el cliente
 * (selector de idioma). Si cambias un slug, actualízalo aquí y nada más.
 */

const locales: readonly Locale[] = ["es", "en"];

const segments = {
  services: { es: "servicios", en: "services" },
  projects: { es: "proyectos", en: "projects" },
  pricing: { es: "precios", en: "pricing" },
  privacy: { es: "aviso-de-privacidad", en: "privacy-notice" },
  cv: { es: "cv", en: "resume" },
} as const satisfies Record<string, Record<Locale, string>>;

export const serviceSlugs: Record<ServiceId, Record<Locale, string>> = {
  websites: { es: "paginas-web", en: "websites" },
  web: { es: "tiendas-en-linea", en: "online-stores" },
  seo: { es: "auditoria-seo", en: "seo-audit" },
  apps: { es: "aplicaciones-web", en: "web-applications" },
  maintenance: { es: "mantenimiento-web", en: "website-maintenance" },
};

export const projectSlugs: Record<ProjectId, Record<Locale, string>> = {
  fitness: { es: "plataforma-entrenadores-fitness", en: "fitness-trainer-platform" },
  seo: { es: "gestion-auditoria-seo", en: "seo-management-audits" },
  health: { es: "monitoreo-salud-medicacion", en: "health-medication-monitoring" },
  templates: { es: "plantillas-web-seo", en: "seo-web-templates" },
  weather: { es: "app-registro-clima", en: "weather-tracking-app" },
};

export function homePath(locale: Locale): string {
  return `/${locale}`;
}

export function servicePath(locale: Locale, id: ServiceId): string {
  return `/${locale}/${segments.services[locale]}/${serviceSlugs[id][locale]}`;
}

export function projectsPath(locale: Locale): string {
  return `/${locale}/${segments.projects[locale]}`;
}

export function projectPath(locale: Locale, id: ProjectId): string {
  return `${projectsPath(locale)}/${projectSlugs[id][locale]}`;
}

export function pricingPath(locale: Locale): string {
  return `/${locale}/${segments.pricing[locale]}`;
}

export function privacyPath(locale: Locale): string {
  return `/${locale}/${segments.privacy[locale]}`;
}

/** Ruta interna del CV profesional. En producción se sirve como cv.amevar.com. */
export function cvPath(locale: Locale): string {
  return `/${locale}/${segments.cv[locale]}`;
}

/** La misma ruta expresada en cada idioma (para hreflang y sitemap). */
export function pathsFor(build: (locale: Locale) => string): Record<Locale, string> {
  return { es: build("es"), en: build("en") };
}

export function findServiceBySlug(locale: Locale, slug: string): ServiceId | undefined {
  return (Object.keys(serviceSlugs) as ServiceId[]).find((id) => serviceSlugs[id][locale] === slug);
}

export function findProjectBySlug(locale: Locale, slug: string): ProjectId | undefined {
  return (Object.keys(projectSlugs) as ProjectId[]).find((id) => projectSlugs[id][locale] === slug);
}

function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/**
 * Traduce una URL pública al otro idioma, incluidos los slugs.
 * Ej.: /es/servicios/tiendas-en-linea → /en/services/online-stores
 * Si la ruta no se reconoce, devuelve la página de inicio del idioma destino.
 */
export function alternatePath(pathname: string, target: Locale): string {
  const [, current, segment, slug] = pathname.split("/");
  if (!isLocale(current)) return homePath(target);

  if (segment === segments.services[current] && slug) {
    const id = findServiceBySlug(current, slug);
    if (id) return servicePath(target, id);
  }

  if (segment === segments.projects[current]) {
    if (!slug) return projectsPath(target);
    const id = findProjectBySlug(current, slug);
    if (id) return projectPath(target, id);
  }

  if (segment === segments.pricing[current]) return pricingPath(target);
  if (segment === segments.privacy[current]) return privacyPath(target);
  if (segment === segments.cv[current]) return cvPath(target);

  return homePath(target);
}
