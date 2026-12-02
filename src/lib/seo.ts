import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

const ogLocale: Record<Locale, string> = {
  es: "es_MX",
  en: "en_US",
};

/** Mapa hreflang → URL para cada idioma, más x-default apuntando al español. */
export function languageAlternates(path = ""): Record<string, string> {
  const entries = routing.locales.map((locale) => [locale, `${siteConfig.url}/${locale}${path}`] as const);
  return {
    ...Object.fromEntries(entries),
    "x-default": `${siteConfig.url}/${routing.defaultLocale}${path}`,
  };
}

interface PageMetadataInput {
  locale: Locale;
  title: string;
  description: string;
  ogTitle: string;
  path?: string;
}

/** Metadatos SEO completos por idioma: canonical, hreflang, Open Graph y Twitter Cards. */
export function buildPageMetadata({ locale, title, description, ogTitle, path = "" }: PageMetadataInput): Metadata {
  const canonical = `${siteConfig.url}/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.brand,
      title: ogTitle,
      description,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}
