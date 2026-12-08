import type { MetadataRoute } from "next";
import { projects, services } from "@/config/content";
import { homePath, pathsFor, pricingPath, privacyPath, projectPath, projectsPath, servicePath } from "@/config/routes";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/** sitemap.xml con cada página en cada idioma y sus alternativas hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: Array<{ paths: Record<Locale, string>; priority: number; changeFrequency: ChangeFrequency }> = [
    { paths: pathsFor(homePath), priority: 1, changeFrequency: "monthly" },
    ...services.map(({ id }) => ({
      paths: pathsFor((locale) => servicePath(locale, id)),
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    { paths: pathsFor(pricingPath), priority: 0.9, changeFrequency: "monthly" },
    { paths: pathsFor(projectsPath), priority: 0.8, changeFrequency: "monthly" },
    ...projects.map(({ id }) => ({
      paths: pathsFor((locale) => projectPath(locale, id)),
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { paths: pathsFor(privacyPath), priority: 0.3, changeFrequency: "yearly" },
  ];

  return pages.flatMap(({ paths, priority, changeFrequency }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(paths[locale]),
      lastModified,
      changeFrequency,
      priority: locale === routing.defaultLocale ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: { languages: languageAlternates(paths) },
    })),
  );
}
