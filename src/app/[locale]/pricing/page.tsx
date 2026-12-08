import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { currentMonthlyPrice, monthlyPlans, packages } from "@/config/pricing";
import { homePath, pathsFor, pricingPath, servicePath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { BentoCard } from "@/components/ui/BentoCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Conditions, PackageCard } from "@/components/pricing/PriceCards";
import { MonthlyPlansBlock } from "@/components/pricing/MonthlyPlans";
import { Diagnostic } from "@/components/sections/Diagnostic";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { ContactStrip } from "@/components/contact/ContactStrip";

// Los precios de lanzamiento vencen por fecha: la página se regenera cada 24 horas.
export const revalidate = 86400;

interface PricingPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PricingPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    paths: pathsFor(pricingPath),
    ogImageAlt: tMeta("ogImageAlt"),
  });
}

export default async function PricingPage({ params }: PricingPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tServices = await getTranslations({ locale, namespace: "Services" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tFaq = await getTranslations({ locale, namespace: "Faq" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("metaTitle"),
    description: t("metaDescription"),
    url: absoluteUrl(pricingPath(locale)),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "OfferCatalog",
      name: t("pageTitle"),
      itemListElement: [
        ...packages.map((item) => ({
          "@type": "Offer",
          name: t(`packages.${item.id}.name`),
          description: t(`packages.${item.id}.tagline`),
          price: item.price,
          priceCurrency: "MXN",
          valueAddedTaxIncluded: false,
          url: absoluteUrl(servicePath(locale, item.service)),
        })),
        ...monthlyPlans.map((plan) => ({
          "@type": "Offer",
          name: t(`plansList.${plan.id}.name`),
          description: t(`plansList.${plan.id}.tagline`),
          priceCurrency: "MXN",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: currentMonthlyPrice(plan),
            priceCurrency: "MXN",
            unitCode: "MON",
            valueAddedTaxIncluded: false,
          },
          url: absoluteUrl(servicePath(locale, "maintenance")),
        })),
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <PageHeader
        titleId="pricing-page-title"
        title={t("pageTitle")}
        breadcrumbLabel={tCommon("breadcrumbLabel")}
        breadcrumbs={[
          { label: tCommon("home"), href: homePath(locale) },
          { label: t("pageTitle"), href: pricingPath(locale) },
        ]}
      >
        <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">{t("pageSubtitle")}</p>
      </PageHeader>

      <section aria-labelledby="pricing-page-title" className="pb-14 sm:pb-20">
        <div className="container-page">
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {packages.map((item) => (
              <PackageCard key={item.id} locale={locale} item={item} />
            ))}
          </ul>
          <Conditions locale={locale} className="mt-4 lg:mt-5" />
        </div>
      </section>

      <section aria-labelledby="plans-title" className="py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading id="plans-title" eyebrow={tServices("items.maintenance.title")} title={t("maintenanceTitle")} subtitle={t("maintenanceSubtitle")} />
          <MonthlyPlansBlock locale={locale} />

          <BentoCard className="mt-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-bold text-ice">{t("otherTitle")}</h2>
              <p className="mt-1 text-sm leading-relaxed">{t("otherText")}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:gap-6">
              {(["seo", "apps"] as const).map((id) => (
                <a key={id} href={servicePath(locale, id)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300">
                  {tServices(`items.${id}.title`)}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </BentoCard>
        </div>
      </section>

      <Diagnostic locale={locale} />

      <ContactStrip locale={locale} />

      <FaqSection locale={locale} items={tFaq.raw("general") as FaqItem[]} />
    </>
  );
}
