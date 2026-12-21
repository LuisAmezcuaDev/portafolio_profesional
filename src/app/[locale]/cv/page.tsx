import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Download, GraduationCap, Languages, Mail, MessageCircle } from "lucide-react";
import { getProject } from "@/config/content";
import { cvExperience, cvProjectLinks, cvProjectOrder, cvStack } from "@/config/cv";
import { siteConfig } from "@/config/site";
import { cvPhotoDataUri } from "@/config/photo";
import { routing } from "@/i18n/routing";
import { externalLinkProps, getSameAs, whatsappUrl } from "@/lib/utils";
import { Badge, StatusDot } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PrintButton } from "@/components/cv/PrintButton";

/**
 * CV profesional en una sola página (single page).
 * En producción se sirve como cv.amevar.com (ver src/proxy.ts);
 * la ruta interna es /es/cv y /en/resume.
 */

const CV_URL = "https://cv.amevar.com";

interface CvPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CvPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Cv" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  const canonical = locale === "es" ? `${CV_URL}/` : `${CV_URL}/en`;
  const image = { url: `/${locale}/opengraph-image/og`, width: 1200, height: 630, alt: tMeta("ogImageAlt") };

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: { es: `${CV_URL}/`, en: `${CV_URL}/en`, "x-default": `${CV_URL}/` },
    },
    openGraph: {
      type: "profile",
      url: canonical,
      siteName: siteConfig.brand,
      title: t("metaTitle"),
      description: t("metaDescription"),
      locale: locale === "es" ? "es_MX" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t("metaTitle"), description: t("metaDescription"), images: [image] },
  };
}

export default async function CvPage({ params }: CvPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Cv" });
  const tProjects = await getTranslations({ locale, namespace: "Projects" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const pillars = t.raw("profile.pillars") as string[];
  const paragraphs = t.raw("profile.paragraphs") as string[];
  const languages = t.raw("education.languages") as string[];
  const facts = ["education", "experience", "mode"] as const;
  const whatsapp = whatsappUrl(t("cta.whatsappMessage"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${CV_URL}/#webpage`,
        url: locale === "es" ? `${CV_URL}/` : `${CV_URL}/en`,
        name: t("metaTitle"),
        description: t("metaDescription"),
        inLanguage: locale === "es" ? "es-MX" : "en",
        mainEntity: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        givenName: siteConfig.givenName,
        familyName: siteConfig.familyName,
        jobTitle: t("hero.role"),
        url: CV_URL,
        email: `mailto:${siteConfig.contact.email}`,
        sameAs: getSameAs(),
        knowsAbout: [...cvStack.wordpressSeo, ...cvStack.development, ...cvStack.workflow],
        worksFor: { "@type": "Organization", name: "Copper Delux", url: "https://artesaniascopperdelux.com" },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ---------- Hero / Perfil ---------- */}
      <section id="top" aria-labelledby="cv-title" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0 -z-10 print:hidden" />
        <div className="container-page pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
          <p className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1.5 text-xs font-medium text-gold sm:text-sm">
            <StatusDot />
            {t("hero.badge")}
          </p>
          <h1 id="cv-title" className="max-w-4xl text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-balance text-ice sm:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-5 text-lg font-semibold text-accent sm:text-2xl">{t("hero.role")}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">{t("hero.summary")}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrintButton size="lg" icon={<Download size={18} aria-hidden="true" />}>
              {t("hero.download")}
            </PrintButton>
            <ButtonLink
              href="#proyectos"
              variant="secondary"
              size="lg"
              icon={<ArrowDown size={18} aria-hidden="true" />}
              iconPosition="end"
              className="print:hidden"
            >
              {t("hero.viewProjects")}
            </ButtonLink>
          </div>
          <p className="mt-3 text-xs print:hidden">{t("hero.downloadHint")}</p>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2 text-ice transition-colors hover:text-accent">
                <Mail size={16} aria-hidden="true" className="text-accent" />
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.social.linkedin} className="inline-flex items-center gap-2 text-ice transition-colors hover:text-accent" {...externalLinkProps}>
                <LinkedInIcon size={16} className="text-accent" />
                LinkedIn
                <span className="sr-only">({tCommon("opensInNewTab")})</span>
              </a>
            </li>
            <li>
              <a href={siteConfig.social.github} className="inline-flex items-center gap-2 text-ice transition-colors hover:text-accent" {...externalLinkProps}>
                <GitHubIcon size={16} className="text-accent" />
                GitHub
                <span className="sr-only">({tCommon("opensInNewTab")})</span>
              </a>
            </li>
          </ul>
            </div>
            <figure className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
              <Image
                src={cvPhotoDataUri}
                alt={t("hero.photoAlt")}
                width={800}
                height={719}
                priority
                className="w-full rounded-3xl border border-gold/25 object-cover shadow-[0_24px_60px_rgb(0_0_0/0.45)]"
              />
            </figure>
          </div>

          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {facts.map((fact) => (
              <BentoCard key={fact} interactive={false} className="p-5 sm:p-6">
                <dt className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  {t(`hero.facts.${fact}.label`)}
                </dt>
                <dd className="mt-2 font-semibold text-ice">{t(`hero.facts.${fact}.value`)}</dd>
              </BentoCard>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Resumen ---------- */}
      <section id="perfil" aria-labelledby="perfil-title" className="container-page py-16 sm:py-20">
        <SectionHeading id="perfil-title" eyebrow={t("profile.eyebrow")} title={t("profile.title")} />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="print:hidden">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 text-base font-semibold text-ice transition-colors hover:text-accent"
              >
                {t("cta.profileLink")}
                <ArrowRight size={16} aria-hidden="true" className="text-accent" />
              </a>
            </p>
          </div>
          <ul className="space-y-3">
            {pillars.map((pillar) => (
              <li key={pillar} className="flex items-center gap-3 rounded-card border border-white/10 bg-white/[0.04] px-5 py-4 font-semibold text-ice">
                <Check size={18} aria-hidden="true" className="shrink-0 text-gold" />
                {pillar}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Experiencia ---------- */}
      <section id="experiencia" aria-labelledby="experiencia-title" className="container-page py-16 sm:py-20">
        <SectionHeading
          id="experiencia-title"
          eyebrow={t("experience.eyebrow")}
          title={t("experience.title")}
          subtitle={t("experience.subtitle")}
        />
        <div className="space-y-6">
          {cvExperience.map((job) => {
            const bullets = t.raw(`experience.items.${job.id}.bullets`) as string[];
            return (
              <BentoCard key={job.id} as="article" featured={job.id === "copper"}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-ice sm:text-2xl">{t(`experience.items.${job.id}.role`)}</h3>
                    <p className="mt-1 font-semibold text-gold">{t(`experience.items.${job.id}.org`)}</p>
                    <p className="mt-1 text-sm">
                      {t(`experience.items.${job.id}.place`)} · {t(`experience.items.${job.id}.period`)}
                    </p>
                  </div>
                  {job.url ? (
                  <a
                    href={job.url}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-ice transition-colors hover:border-accent/50 hover:text-accent print:hidden"
                    {...externalLinkProps}
                  >
                    {t("experience.visitSite")}
                    <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="sr-only">({tCommon("opensInNewTab")})</span>
                  </a>
                  ) : null}
                </div>
                <ul className="mt-6 space-y-3 leading-relaxed">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                  {job.stack.map((item) => (
                    <Badge key={item} as="li">
                      {item}
                    </Badge>
                  ))}
                </ul>
              </BentoCard>
            );
          })}
        </div>
      </section>

      {/* ---------- CTA intermedio: correo principal, WhatsApp secundario ---------- */}
      <section aria-labelledby="cta-intermedio-title" className="container-page pb-16 print:hidden sm:pb-20">
        <BentoCard featured className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="cta-intermedio-title" className="text-2xl font-bold tracking-tight text-balance text-ice">
              {t("cta.midpointTitle")}
            </h2>
            <p className="mt-2 leading-relaxed">{t("cta.midpointText")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <ButtonLink href={`mailto:${siteConfig.contact.email}`} size="lg" icon={<Mail size={18} aria-hidden="true" />}>
              {t("cta.email")}
            </ButtonLink>
            {whatsapp ? (
              <ButtonLink
                href={whatsapp}
                external
                newTabLabel={tCommon("opensInNewTab")}
                variant="secondary"
                size="lg"
                icon={<MessageCircle size={18} aria-hidden="true" />}
              >
                {t("cta.whatsapp")}
              </ButtonLink>
            ) : null}
          </div>
        </BentoCard>
      </section>

      {/* ---------- Proyectos ---------- */}
      <section id="proyectos" aria-labelledby="proyectos-title" className="container-page py-16 sm:py-20">
        <SectionHeading
          id="proyectos-title"
          eyebrow={t("projects.eyebrow")}
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {cvProjectOrder.map((id) => {
            const isCustom = id === "amevar" || id === "meson";
            const hasOverride = isCustom || id === "seo" || id === "templates" || id === "health" || id === "weather";
            const project = isCustom ? null : getProject(id);
            const title = hasOverride ? t(`projects.items.${id}.title`) : tProjects(`items.${id}.title`);
            const description = hasOverride
              ? t(`projects.items.${id}.description`)
              : tProjects(`items.${id}.description`);
            const stack =
              id === "amevar"
                ? ["Next.js", "React", "Tailwind CSS", "next-intl", "TypeScript"]
                : id === "meson"
                  ? ["Next.js", "React", "Tailwind CSS", "JavaScript", "SEO técnico"]
                  : id === "templates"
                    ? ["WordPress", "SEO de contenidos", "Optimización web"]
                    : (project?.stack ?? []);
            const statusLabel =
              id === "seo" || id === "meson" || id === "templates" || id === "health" || id === "weather"
                ? t(`projects.status.${id}`)
                : project
                  ? tProjects(`status.${project.status}`)
                  : null;
            const link = cvProjectLinks[id];

            return (
              <BentoCard key={id} as="article" featured={id === "seo" || id === "meson"} className="flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-bold text-balance text-ice">{title}</h3>
                  {statusLabel ? <Badge tone="outline">{statusLabel}</Badge> : null}
                </div>
                {hasOverride ? (
                  <p className="mt-2 text-sm font-semibold text-gold">{t(`projects.items.${id}.role`)}</p>
                ) : null}
                <p className="mt-3 flex-1 leading-relaxed">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                  {stack.map((item) => (
                    <Badge key={item} as="li">
                      {item}
                    </Badge>
                  ))}
                </ul>
                {link ? (
                <p className="mt-6 print:hidden">
                  <a
                    href={link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ice transition-colors hover:text-accent"
                    {...externalLinkProps}
                  >
                    {link.includes("github.com") ? t("projects.viewGithub") : t("projects.viewSite")}
                    <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="sr-only">({tCommon("opensInNewTab")})</span>
                  </a>
                </p>
                ) : null}
              </BentoCard>
            );
          })}
        </div>
        <p className="mt-8 print:hidden">
          <a
            href={siteConfig.social.github}
            className="inline-flex items-center gap-2 font-semibold text-ice transition-colors hover:text-accent"
            {...externalLinkProps}
          >
            <GitHubIcon size={17} className="text-accent" />
            {t("cta.projectsGithub")}
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">({tCommon("opensInNewTab")})</span>
          </a>
        </p>
      </section>

      {/* ---------- Stack ---------- */}
      <section id="stack" aria-labelledby="stack-title" className="container-page py-16 sm:py-20">
        <SectionHeading id="stack-title" eyebrow={t("stack.eyebrow")} title={t("stack.title")} subtitle={t("stack.subtitle")} />
        <div className="grid gap-6 lg:grid-cols-2">
          <BentoCard featured>
            <h3 className="text-lg font-bold text-ice">{t("stack.wordpressSeoTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed">{t("stack.wordpressSeoText")}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cvStack.wordpressSeo.map((item) => (
                <Badge key={item} as="li" tone="accent">
                  {item}
                </Badge>
              ))}
            </ul>
          </BentoCard>
          <BentoCard>
            <h3 className="text-lg font-bold text-ice">{t("stack.developmentTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed">{t("stack.developmentText")}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cvStack.development.map((item) => (
                <Badge key={item} as="li">
                  {item}
                </Badge>
              ))}
            </ul>
          </BentoCard>
          <BentoCard className="lg:col-span-2">
            <h3 className="text-lg font-bold text-ice">{t("stack.workflowTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed">{t("stack.workflowText")}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cvStack.workflow.map((item) => (
                <Badge key={item} as="li" tone="success">
                  {item}
                </Badge>
              ))}
            </ul>
          </BentoCard>
        </div>
      </section>

      {/* ---------- Educación ---------- */}
      <section id="educacion" aria-labelledby="educacion-title" className="container-page py-16 sm:py-20">
        <SectionHeading id="educacion-title" eyebrow={t("education.eyebrow")} title={t("education.title")} />
        <div className="grid gap-6 md:grid-cols-2">
          <BentoCard className="flex gap-4">
            <CardIcon>
              <GraduationCap size={20} aria-hidden="true" />
            </CardIcon>
            <div>
              <h3 className="font-bold text-balance text-ice">{t("education.degree")}</h3>
              <p className="mt-2 text-sm leading-relaxed">{t("education.degreeNote")}</p>
            </div>
          </BentoCard>
          <BentoCard className="flex gap-4">
            <CardIcon tone="success">
              <Languages size={20} aria-hidden="true" />
            </CardIcon>
            <div>
              <h3 className="font-bold text-ice">{t("education.languagesTitle")}</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
          </BentoCard>
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section id="contacto" aria-labelledby="contacto-title" className="container-page py-16 sm:py-20">
        <BentoCard featured className="text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t("contact.eyebrow")}</p>
          <h2 id="contacto-title" className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl">
            {t("contact.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed">{t("contact.text")}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={`mailto:${siteConfig.contact.email}`} size="lg" icon={<Mail size={18} aria-hidden="true" />}>
              {t("contact.email")}
            </ButtonLink>
            {whatsapp ? (
              <ButtonLink
                href={whatsapp}
                external
                newTabLabel={tCommon("opensInNewTab")}
                variant="secondary"
                size="lg"
                icon={<MessageCircle size={18} aria-hidden="true" />}
              >
                {t("cta.whatsapp")}
              </ButtonLink>
            ) : null}
            <PrintButton size="lg" variant="secondary" icon={<Download size={18} aria-hidden="true" />}>
              {t("contact.download")}
            </PrintButton>
          </div>
        </BentoCard>
      </section>
    </>
  );
}
