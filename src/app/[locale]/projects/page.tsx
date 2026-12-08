import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MessageCircle } from "lucide-react";
import { projects } from "@/config/content";
import { homePath, pathsFor, projectPath, projectsPath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { whatsappOrContact } from "@/lib/utils";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { ContactInline } from "@/components/contact/ContactStrip";

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

/** Proporciones del Bento Grid: los dos primeros más grandes, el resto en tercios. */
const indexLayout = (index: number): string => (index < 2 ? "lg:col-span-3" : "lg:col-span-2");

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Projects" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t("indexMetaTitle"),
    description: t("indexMetaDescription"),
    paths: pathsFor(projectsPath),
    ogImageAlt: tMeta("ogImageAlt"),
  });
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Projects" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tContact = await getTranslations({ locale, namespace: "Contact" });
  const tFaq = await getTranslations({ locale, namespace: "Faq" });
  const cta = whatsappOrContact(locale, tContact("whatsappMessage"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("indexMetaTitle"),
    description: t("indexMetaDescription"),
    url: absoluteUrl(projectsPath(locale)),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    author: { "@id": `${siteConfig.url}/#person` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(projectPath(locale, project.id)),
        name: t(`items.${project.id}.title`),
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <PageHeader
        titleId="projects-index-title"
        title={t("indexTitle")}
        breadcrumbLabel={tCommon("breadcrumbLabel")}
        breadcrumbs={[
          { label: tCommon("home"), href: homePath(locale) },
          { label: t("indexTitle"), href: projectsPath(locale) },
        ]}
      >
        <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">{t("indexSubtitle")}</p>
      </PageHeader>

      <section aria-labelledby="projects-index-title" className="pb-20 sm:pb-28">
        <div className="container-page">
          <ul className="grid gap-4 lg:grid-cols-6 lg:gap-5">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                headingLevel="h2"
                className={indexLayout(index)}
              />
            ))}
          </ul>
          <p className="mt-8 text-sm">{t("note")}</p>

          <BentoCard featured interactive={false} className="mt-16 flex flex-col items-start justify-between gap-6 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ice sm:text-3xl">{t("ctaTitle")}</h2>
              <p className="mt-3 max-w-xl leading-relaxed">{t("ctaText")}</p>
              <ContactInline locale={locale} className="mt-5" />
            </div>
            <ButtonLink
              href={cta.href}
              external={cta.external}
              newTabLabel={tCommon("opensInNewTab")}
              size="lg"
              icon={<MessageCircle size={18} aria-hidden="true" />}
              className="shrink-0"
            >
              {t("ctaButton")}
            </ButtonLink>
          </BentoCard>
        </div>
      </section>

      <FaqSection locale={locale} items={tFaq.raw("projects") as FaqItem[]} className="pt-0 sm:pt-0" />
    </>
  );
}
