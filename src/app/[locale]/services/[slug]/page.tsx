import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Check, Globe, MessageCircle } from "lucide-react";
import { getProject, services } from "@/config/content";
import { currentMonthlyPrice, fillVariables, monthlyPlans, packagesFor, priceVariables } from "@/config/pricing";
import { findServiceBySlug, homePath, pathsFor, pricingPath, projectsPath, servicePath, serviceSlugs } from "@/config/routes";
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
import { Conditions, PackageCard } from "@/components/pricing/PriceCards";
import { MonthlyPlansBlock } from "@/components/pricing/MonthlyPlans";
import { ContactInline } from "@/components/contact/ContactStrip";
import { Diagnostic } from "@/components/sections/Diagnostic";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";

interface ServicePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Los precios de lanzamiento vencen por fecha: la página se regenera cada 24 horas.
export const revalidate = 86400;

// Solo existen los slugs definidos en src/config/routes.ts, cada uno en su idioma.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map(({ id }) => ({ locale, slug: serviceSlugs[id][locale] })));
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
  const tPricing = await getTranslations({ locale, namespace: "Pricing" });
  const tProjects = await getTranslations({ locale, namespace: "Projects" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const { icon: Icon, relatedProjects, offer } = service;

  const intro = t.raw(`items.${id}.intro`) as string[];
  const problems = t.raw(`items.${id}.problems`) as string[];
  const deliverables = t.raw(`items.${id}.deliverables`) as string[];
  const vars = priceVariables(locale);
  const modes = (t.raw(`items.${id}.modes`) as string[]).map((text) => fillVariables(text, vars));
  const process = t.raw(`items.${id}.process`) as Array<{ title: string; text: string }>;
  const faq = t.raw(`items.${id}.faq`) as FaqItem[];
  const cta = whatsappOrContact(locale, t(`items.${id}.whatsappMessage`));
  const otherServices = services.filter((item) => item.id !== id);
  const servicePackages = packagesFor(id);
  const pageUrl = absoluteUrl(servicePath(locale, id));

  // Precios para los datos estructurados (los mismos que se muestran en la página).
  const offers =
    offer === "packages"
      ? servicePackages.map((item) => ({
          "@type": "Offer",
          name: tPricing(`packages.${item.id}.name`),
          price: item.price,
          priceCurrency: "MXN",
          valueAddedTaxIncluded: false,
        }))
      : offer === "plans"
        ? monthlyPlans.map((plan) => ({
            "@type": "Offer",
            name: tPricing(`plansList.${plan.id}.name`),
            priceCurrency: "MXN",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: currentMonthlyPrice(plan),
              priceCurrency: "MXN",
              unitCode: "MON",
              valueAddedTaxIncluded: false,
            },
          }))
        : undefined;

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
    ...(offers ? { offers } : {}),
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
            href="#offer"
            variant="secondary"
            size="lg"
            icon={<ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
            iconPosition="end"
          >
            {offer === "packages" ? t("packagesTitle") : offer === "plans" ? t("plansTitle") : t("includesTitle")}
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

      {/* Oferta: paquetes, planes o entregables */}
      <section id="offer" aria-labelledby="offer-title" className="py-14 sm:py-20">
        <div className="container-page">
          {offer === "packages" ? (
            <>
              <SectionHeading id="offer-title" eyebrow={tPricing("eyebrow")} title={t("packagesTitle")} subtitle={tPricing("subtitle")} />
              <ul className={cn("grid gap-4 lg:gap-5", servicePackages.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl")}>
                {servicePackages.map((item) => (
                  <PackageCard key={item.id} locale={locale} item={item} />
                ))}
              </ul>
              <Conditions locale={locale} className="mt-4 lg:mt-5" />
              <p className="mt-6 text-sm">
                <a href={pricingPath(locale)} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-sky-300">
                  {tPricing("viewAll")}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </p>
            </>
          ) : null}

          {offer === "plans" ? (
            <>
              <SectionHeading id="offer-title" eyebrow={tPricing("eyebrow")} title={t("plansTitle")} subtitle={tPricing("maintenanceSubtitle")} />
              <MonthlyPlansBlock locale={locale} />
            </>
          ) : null}

          {offer === "deliverables" ? (
            <>
              <SectionHeading id="offer-title" eyebrow={t(`items.${id}.tech`)} title={t("includesTitle")} />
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
                  <h3 className="text-xl font-bold text-ice">{t("modeLabel")}</h3>
                  <ul className="mt-5 grid gap-2">
                    {modes.map((mode) => (
                      <li key={mode} className="rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-sm font-medium text-ice/90">
                        {mode}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={cta.href} external={cta.external} newTabLabel={tCommon("opensInNewTab")} className="w-full" icon={ctaIcon}>
                      {t(`items.${id}.cta`)}
                    </ButtonLink>
                  </div>
                </BentoCard>
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Gancho: diagnóstico SEO gratis en la página de SEO */}
      {id === "seo" ? <Diagnostic locale={locale} /> : null}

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
      {relatedProjects.length > 0 ? (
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
      ) : null}

      {/* Preguntas frecuentes del servicio */}
      <FaqSection locale={locale} items={faq} title={t("faqTitle")} />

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
            <ContactInline locale={locale} className="mt-6" />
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
