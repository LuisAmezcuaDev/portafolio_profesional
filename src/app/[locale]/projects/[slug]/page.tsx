import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, Lock, MessageCircle } from "lucide-react";
import { getService, projects } from "@/config/content";
import { findProjectBySlug, homePath, pathsFor, projectPath, projectSlugs, projectsPath, servicePath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { externalLinkProps, whatsappOrContact } from "@/lib/utils";
import type { ProjectDefinition } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { ContactInline } from "@/components/contact/ContactStrip";

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Solo existen los slugs definidos en src/config/routes.ts, cada uno en su idioma.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map(({ id }) => ({ locale, slug: projectSlugs[id][locale] })));
}

async function resolve(params: ProjectPageProps["params"]): Promise<{ locale: Locale; project: ProjectDefinition } | null> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const id = findProjectBySlug(locale, slug);
  const project = projects.find((item) => item.id === id);
  return project ? { locale, project } : null;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, project } = resolved;
  const t = await getTranslations({ locale, namespace: "Projects" });
  const title = t(`items.${project.id}.title`);
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t("metaTitle", { title }),
    ogTitle: title,
    description: t(`items.${project.id}.description`),
    paths: pathsFor((l) => projectPath(l, project.id)),
    ogImageAlt: tMeta("ogImageAlt"),
  });
}

/** URL del enlace a GitHub: repositorio exacto, perfil mientras no haya repo, o null si es privado. */
function githubLink(project: ProjectDefinition): { href: string; kind: "repo" | "profile" } | null {
  const { repository } = project;
  if (repository.type === "repo") return { href: repository.url, kind: "repo" };
  if (repository.type === "profile" && siteConfig.social.github) return { href: siteConfig.social.github, kind: "profile" };
  return null;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, project } = resolved;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Projects" });
  const tServices = await getTranslations({ locale, namespace: "Services" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tFaq = await getTranslations({ locale, namespace: "Faq" });

  const { id, icon: Icon, status, category, stack, screenshots, demoUrl, relatedService } = project;
  const title = t(`items.${id}.title`);
  const description = t(`items.${id}.description`);
  const github = githubLink(project);
  const cta = whatsappOrContact(locale, t("ctaWhatsapp", { title }));
  const service = getService(relatedService);
  const ServiceIcon = service.icon;
  const others = projects.filter((item) => item.id !== id).slice(0, 3);
  const pageUrl = absoluteUrl(projectPath(locale, id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": github?.kind === "repo" ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${pageUrl}#project`,
    name: title,
    description,
    url: pageUrl,
    inLanguage: locale === "es" ? "es-MX" : "en",
    creativeWorkStatus: t(`status.${status}`),
    keywords: stack.join(", "),
    author: { "@type": "Person", "@id": `${siteConfig.url}/#person`, name: siteConfig.name, url: siteConfig.url },
    ...(github?.kind === "repo" ? { codeRepository: github.href } : {}),
    ...(screenshots[0] ? { image: absoluteUrl(screenshots[0].src) } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. Nombre del proyecto + 2. Descripción + 3. Estatus */}
      <PageHeader
        titleId="project-title"
        title={title}
        breadcrumbLabel={tCommon("breadcrumbLabel")}
        breadcrumbs={[
          { label: tCommon("home"), href: homePath(locale) },
          { label: t("indexTitle"), href: projectsPath(locale) },
          { label: title, href: projectPath(locale, id) },
        ]}
        eyebrow={
          <>
            <ProjectStatusBadge locale={locale} status={status} />
            <Badge tone="outline">{t(`category.${category}`)}</Badge>
          </>
        }
      >
        <p className="mt-6 max-w-3xl text-base leading-relaxed sm:text-lg">{description}</p>
      </PageHeader>

      <section aria-label={t("descriptionLabel")} className="pb-14 sm:pb-20">
        <div className="container-page grid gap-4 lg:grid-cols-12 lg:gap-5">
          <BentoCard featured className="lg:col-span-7">
            <CardIcon>
              <Icon size={20} />
            </CardIcon>
            <h2 className="mt-6 text-xl font-bold text-ice sm:text-2xl">{t("challengeLabel")}</h2>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">{t(`items.${id}.challenge`)}</p>
          </BentoCard>

          {/* Ficha técnica: estatus, stack y GitHub */}
          <BentoCard className="lg:col-span-5">
            <dl className="grid gap-7">
              <div>
                <dt className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("statusLabel")}</dt>
                <dd className="mt-3">
                  <ProjectStatusBadge locale={locale} status={status} />
                </dd>
              </div>

              {/* 4. Stack tecnológico */}
              <div>
                <dt className="text-xs font-semibold tracking-wider text-ice/80 uppercase">
                  {category === "seoCase" ? t("toolsLabel") : t("stackLabel")}
                </dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {stack.map((tech) => (
                      <li key={tech} className="rounded-xl border border-white/10 bg-ink/60 px-3.5 py-2 text-sm font-medium text-ice">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              {/* 5. Liga de GitHub */}
              <div>
                <dt className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("githubLabel")}</dt>
                <dd className="mt-3">
                  {github ? (
                    <a
                      href={github.href}
                      {...externalLinkProps}
                      className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 text-sm font-semibold text-ice transition-colors hover:border-accent/50"
                    >
                      <GitHubIcon size={18} />
                      {github.kind === "repo" ? t("githubRepo") : t("githubProfile")}
                      <ArrowUpRight size={16} aria-hidden="true" className="text-muted group-hover:text-accent" />
                      <span className="sr-only">({tCommon("opensInNewTab")})</span>
                    </a>
                  ) : (
                    <p className="inline-flex items-start gap-2 text-sm leading-relaxed">
                      <Lock size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                      {t("githubPrivate")}
                    </p>
                  )}
                  {demoUrl ? (
                    <a
                      href={demoUrl}
                      {...externalLinkProps}
                      className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300"
                    >
                      {t("demoLabel")}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">({tCommon("opensInNewTab")})</span>
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </BentoCard>
        </div>
      </section>

      {/* 6. Capturas de pantalla */}
      <section aria-labelledby="screenshots-title" className="py-14 sm:py-20">
        <div className="container-page">
          <h2 id="screenshots-title" className="mb-8 text-2xl font-bold tracking-tight text-ice sm:text-3xl">
            {t("screenshotsLabel")}
          </h2>
          {screenshots.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {screenshots.map((shot, index) => (
                <li key={shot.src} className={index === 0 && screenshots.length % 2 === 1 ? "sm:col-span-2" : undefined}>
                  <figure className="overflow-hidden rounded-card border border-white/10 bg-panel">
                    <Image
                      src={shot.src}
                      width={shot.width}
                      height={shot.height}
                      alt={t("screenshotAlt", { title, number: index + 1 })}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <div className="overflow-hidden rounded-card border border-dashed border-white/15">
              <ProjectCover
                image={undefined}
                alt=""
                icon={Icon}
                pendingLabel={t("screenshotsPending")}
                sizes="100vw"
                className="aspect-[16/7] sm:aspect-[16/5]"
              />
            </div>
          )}
        </div>
      </section>

      {/* 7. CTA */}
      <section aria-labelledby="project-cta-title" className="py-14 sm:py-20">
        <div className="container-page">
          <BentoCard featured interactive={false} className="grid gap-10 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 id="project-cta-title" className="text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl">
                {t("ctaTitle")}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">{t("ctaText")}</p>
              <ButtonLink
                href={cta.href}
                external={cta.external}
                newTabLabel={tCommon("opensInNewTab")}
                size="lg"
                className="mt-8"
                icon={<MessageCircle size={18} aria-hidden="true" />}
              >
                {t("ctaButton")}
              </ButtonLink>
              <ContactInline locale={locale} className="mt-6" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("relatedServiceLabel")}</p>
              <a
                href={servicePath(locale, relatedService)}
                className="group mt-3 flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/60 p-5 transition-colors hover:border-sky-400/40"
              >
                <CardIcon>
                  <ServiceIcon size={20} />
                </CardIcon>
                <span className="flex-1">
                  <span className="block font-semibold text-ice transition-colors group-hover:text-accent">
                    {tServices(`items.${relatedService}.title`)}
                  </span>
                  <span className="mt-1 block text-sm">{tServices(`items.${relatedService}.tech`)}</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </BentoCard>
        </div>
      </section>

      <FaqSection locale={locale} items={tFaq.raw("projects") as FaqItem[]} />

      {/* Otros proyectos */}
      <section aria-labelledby="other-projects-title" className="pt-6 pb-20 sm:pb-28">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 id="other-projects-title" className="text-2xl font-bold tracking-tight text-ice sm:text-3xl">
              {t("otherProjects")}
            </h2>
            <a href={projectsPath(locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300">
              {t("viewAll")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {others.map((other) => (
              <ProjectCard key={other.id} project={other} locale={locale} variant="compact" />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
