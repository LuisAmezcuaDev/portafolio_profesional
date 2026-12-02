import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

const ogLocale: Record<Locale, string> = {
  es: "es_MX",
  en: "en_US",
};

/** Convierte una ruta ("/es/servicios/...") en URL absoluta. */
export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path}`;
}

/** Mapa hreflang → URL absoluta para cada idioma, más x-default apuntando al español. */
export function languageAlternates(paths: Record<Locale, string>): Record<string, string> {
  const entries = routing.locales.map((locale) => [locale, absoluteUrl(paths[locale])] as const);
  return {
    ...Object.fromEntries(entries),
    "x-default": absoluteUrl(paths[routing.defaultLocale]),
  };
}

interface PageMetadataInput {
  locale: Locale;
  title: string;
  description: string;
  ogTitle?: string;
  /** La misma página en cada idioma (las URLs y slugs pueden ser distintos). */
  paths: Record<Locale, string>;
  /** Texto alternativo de la imagen Open Graph del idioma. */
  ogImageAlt: string;
}

/** Metadatos SEO completos por idioma: canonical, hreflang, Open Graph y Twitter Cards. */
export function buildPageMetadata({ locale, title, description, ogTitle = title, paths, ogImageAlt }: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(paths[locale]);
  // Imagen Open Graph generada en src/app/[locale]/opengraph-image.tsx.
  // Se declara aquí porque las páginas anidadas no heredan la imagen del segmento padre.
  const image = { url: `/${locale}/opengraph-image/og`, width: 1200, height: 630, alt: ogImageAlt };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(paths),
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.brand,
      title: ogTitle,
      description,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
  };
}
