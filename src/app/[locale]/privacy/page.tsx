import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fillVariables } from "@/config/pricing";
import { homePath, pathsFor, privacyPath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

/** Fecha de la última actualización del aviso. Cámbiala cada vez que edites el texto. */
const PRIVACY_UPDATED = "2026-12-08";

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    paths: pathsFor(privacyPath),
    ogImageAlt: tMeta("ogImageAlt"),
  });
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Privacy" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const sections = t.raw("sections") as Array<{ title: string; paragraphs: string[] }>;
  const vars = {
    name: siteConfig.name,
    domain: siteConfig.domain,
    email: siteConfig.contact.email,
  };
  const date = new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${PRIVACY_UPDATED}T00:00:00Z`),
  );

  return (
    <>
      <PageHeader
        titleId="privacy-title"
        title={t("title")}
        breadcrumbLabel={tCommon("breadcrumbLabel")}
        breadcrumbs={[
          { label: tCommon("home"), href: homePath(locale) },
          { label: t("title"), href: privacyPath(locale) },
        ]}
      >
        <p className="mt-5 text-sm">{t("updated", { date })}</p>
      </PageHeader>

      <section aria-labelledby="privacy-title" className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="max-w-3xl space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold text-ice sm:text-2xl">{section.title}</h2>
                <div className="mt-3 space-y-3 leading-relaxed">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{fillVariables(paragraph, vars)}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
