import { getTranslations } from "next-intl/server";
import { services, stackGroups } from "@/config/content";
import { packagesFor } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { getSameAs } from "@/lib/utils";

const inLanguage: Record<Locale, string> = { es: "es-MX", en: "en" };

/**
 * Datos estructurados Schema.org (JSON-LD), coherentes con el contenido visible.
 * Tipos: WebSite + ProfilePage + Person, con los servicios como Offer del Person.
 *
 * No se usa ProfessionalService porque es un subtipo de LocalBusiness (requiere dirección física)
 * y AMEVAR es una marca personal que trabaja 100% remoto. No se incluyen reseñas ni calificaciones.
 */
export async function JsonLd({ locale }: { locale: Locale }) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });
  const tServices = await getTranslations({ locale, namespace: "Services" });

  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;
  const pageUrl = `${siteConfig.url}/${locale}`;
  const sameAs = getSameAs();
  const email = siteConfig.contact.email;

  const offers = services.map(({ id }) => {
    const offer: Record<string, unknown> = {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: tServices(`items.${id}.title`),
        description: tServices(`items.${id}.ideal`),
        provider: { "@id": personId },
      },
    };
    const list = packagesFor(id);
    if (list.length > 0) {
      offer.priceSpecification = {
        "@type": "PriceSpecification",
        minPrice: Math.min(...list.map((item) => item.price)),
        priceCurrency: "MXN",
        valueAddedTaxIncluded: false,
      };
    }
    return offer;
  });

  const knowsAbout = Array.from(
    new Set([
      "SEO",
      locale === "es" ? "Desarrollo web" : "Web development",
      locale === "es" ? "Auditoría SEO" : "SEO audit",
      ...stackGroups.flatMap((group) => group.items),
    ]),
  );

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.brand,
        alternateName: siteConfig.domain,
        inLanguage: Object.values(inLanguage),
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: tMeta("title"),
        description: tMeta("description"),
        inLanguage: inLanguage[locale],
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        givenName: siteConfig.givenName,
        familyName: siteConfig.familyName,
        jobTitle: tMeta("jobTitle"),
        url: siteConfig.url,
        brand: { "@type": "Brand", name: siteConfig.brand },
        knowsAbout,
        makesOffer: offers,
        ...(email ? { email: `mailto:${email}` } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Se escapa "<" para evitar cierres prematuros de la etiqueta <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
