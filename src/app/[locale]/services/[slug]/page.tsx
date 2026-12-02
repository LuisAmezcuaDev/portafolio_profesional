import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Check, Globe, MessageCircle } from "lucide-react";
import { getProject, services } from "@/config/content";
import { findServiceBySlug, homePath, pathsFor, projectsPath, servicePath, serviceSlugs } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { cn, whatsappOrContact } from "@/lib/utils";
import type { ServiceId } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ServicePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Solo existen los slugs definidos en src/config/routes.ts, cada uno en su idioma.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map(({ id }) => ({ locale, slug: serviceSlugs[id][locale] })),
  );
}

async function resolve(params: ServicePageProps["params"]): Promise<{ locale: Locale; id: ServiceId } | null> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const id = findServiceBySlug(locale, slug);
  return id ? { locale, id } : null;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, id } = resolved;
  const t = await getTranslations({ locale, namespace: "Services" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t(`items.${id}.metaTitle`),
    description: t(`items.${id}.metaDescription`),
    paths: pathsFor((l) => servicePath(l, id)),
    ogImageAlt: tMeta("ogImageAlt"),
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, id } = resolved;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Services" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });
  const tProjects = await getTranslations({ locale, namespace: "Projects" });

  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const { icon: Icon, relatedProjects } = service;

  const intro = t.raw(`items.${id}.intro`) as string[];
  const problems = t.raw(`items.${id}.problems`) as string[];
  const deliverables = t.raw(`items.${id}.deliverables`) as string[];
  const modes = t.raw(`items.${id}.modes`) as string[];
  const process = t.raw(`items.${id}.process`) as Array<{ title: string; text: string }>;
  const price = t(`items.${id}.price`);
  const cta = whatsappOrContact(locale, t(`items.${id}.whatsappMessage`));
  const otherServices = services.filter((item) => item.id !== id);
  const pageUrl = absoluteUrl(servicePath(locale, id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: t(`items.${id}.title`),
    description: t(`items.${id}.metaDescription`),
    url: pageUrl,
    serviceType: t(`items.${id}.title`),
    provider: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      jobTitle: tMeta("jobTitle"),
      url: siteConfig.url,
    },
    areaServed: { "@type": "Country", name: "Mexico" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: pageUrl },
    ...(id === "web"
      ? {
          offers: {
            "@type": "Offer",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 7500, priceCurrency: "MXN" },
          },
        }
      : {}),
  };

  const ctaIcon = <MessageCircle size={18} aria-hidden="true" />;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <PageHeader
        titleId="service-title"
        title={t(`items.${id}.headline`)}
        breadcrumbLabel={tCommon("breadcrumbLabel")}
        breadcrumbs={[
          { label: tCommon("home"), href: homePath(locale) },
          { label: t("title"), href: `${homePath(locale)}#services` },
          { label: t(`items.${id}.title`), href: servicePath(locale, id) },
        ]}
        eyebrow={
          <>
            <CardIcon>
              <Icon size={20} />
            </CardIcon>
            <Badge tone="accent">{t(`items.${id}.tech`)}</Badge>
          </>
        }
      >
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed sm:text-lg">
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={cta.href} external={cta.external} newTabLabel={tCommon("opensInNewTab")} size="lg" icon={ctaIcon}>
            {t(`items.${id}.cta`)}
          </ButtonLink>
          <ButtonLink
            href="#includes"
            variant="secondary"
            size="lg"
            icon={<ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
            iconPosition="end"
          >
            {t("includesTitle")}
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Para quién es + qué resuelve */}
      <section aria-labelledby="ideal-title" className="py-14 sm:py-20">
        <div className="container-page grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:gap-5">
          <BentoCard featured>
            <h2 id="ideal-title" className="text-xl font-bold text-ice sm:text-2xl">
              {t("idealTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">{t(`items.${id}.ideal`)}</p>
            <p className="mt-8 inline-flex items-start gap-2 text-sm">
              <Globe size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
              {t("remoteNote")}
            </p>
          </BentoCard>
          <BentoCard>
            <h2 className="text-xl font-bold text-ice sm:text-2xl">{t("problemsTitle")}</h2>
            <ol className="mt-6 grid gap-3">
              {problems.map((problem, index) => (
                <li key={problem} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-ink/60 p-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1 leading-snug text-ice/90">{problem}</span>
                </li>
              ))}
            </ol>
          </BentoCard>
        </div>
      </section>

      {/* Qué incluye + inversión */}
      <section id="includes" aria-labelledby="includes-title" className="py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading id="includes-title" eyebrow={t(`items.${id}.tech`)} title={t("includesTitle")} />
          <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:gap-5">
            <BentoCard>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-snug">
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <span className="text-ice/90">{item}</span>
                  </li>
                ))}
              </ul>
            </BentoCard>
            <BentoCard featured className="flex flex-col">
              <h3 className="text-xl font-bold text-ice">{t("investmentTitle")}</h3>
              {price ? (
                <>
                  <p className="mt-5 text-2xl font-extrabold text-ice">{price}</p>
                  <p className="mt-2 text-sm leading-relaxed">{t(`items.${id}.priceNote`)}</p>
                </>
              ) : null}
              {modes.length > 0 ? (
                <ul className="mt-5 grid gap-2">
                  {modes.map((mode) => (
                    <li key={mode} className="rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-sm font-medium text-ice/90">
                      {mode}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-auto pt-8">
                <ButtonLink href={cta.href} external={cta.external} newTabLabel={tCommon("opensInNewTab")} className="w-full" icon={ctaIcon}>
                  {t(`items.${id}.cta`)}
                </ButtonLink>
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section aria-labelledby="process-title" className="py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading id="process-title" eyebrow={t("eyebrow")} title={t("processTitle")} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {process.map((step, index) => (
              <BentoCard key={step.title} as="li">
                <span className="text-sm font-bold tracking-widest text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-ice">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
              </BentoCard>
            ))}
          </ol>
        </div>
      </section>

      {/* Proyectos relacionados */}
      <section aria-labelledby="related-title" className="py-14 sm:py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 id="related-title" className="text-3xl font-bold tracking-tight text-ice sm:text-4xl">
              {t("relatedProjectsTitle")}
            </h2>
            <a href={projectsPath(locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300">
              {tProjects("viewAll")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className={cn("grid gap-4 lg:gap-5", relatedProjects.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
            {relatedProjects.map((projectId) => (
              <ProjectCard key={projectId} project={getProject(projectId)} locale={locale} variant="compact" />
            ))}
          </ul>
        </div>
      </section>

      {/* CTA final + otros servicios */}
      <section aria-labelledby="service-cta-title" className="py-14 sm:py-20">
        <div className="container-page grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
          <BentoCard featured interactive={false} className="sm:p-12">
            <h2 id="service-cta-title" className="text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">{t("ctaText")}</p>
            <ButtonLink href={cta.href} external={cta.external} newTabLabel={tCommon("opensInNewTab")} size="lg" className="mt-8" icon={ctaIcon}>
              {t(`items.${id}.cta`)}
            </ButtonLink>
          </BentoCard>
          <BentoCard>
            <h2 className="text-xl font-bold text-ice">{t("otherServicesTitle")}</h2>
            <ul className="mt-5 grid gap-3">
              {otherServices.map(({ id: otherId, icon: OtherIcon }) => (
                <li key={otherId}>
                  <a
                    href={servicePath(locale, otherId)}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/60 p-4 transition-colors hover:border-sky-400/40"
                  >
                    <CardIcon>
                      <OtherIcon size={20} />
                    </CardIcon>
                    <span className="flex-1 font-semibold text-ice transition-colors group-hover:text-accent">
                      {t(`items.${otherId}.title`)}
                    </span>
                    <ArrowRight size={16} aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </BentoCard>
        </div>
      </section>
    </>
  );
}
