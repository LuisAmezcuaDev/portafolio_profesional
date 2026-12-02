import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { homePath, pathsFor } from "@/config/routes";
import { buildPageMetadata } from "@/lib/seo";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { JsonLd } from "@/components/seo/JsonLd";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    ogTitle: t("ogTitle"),
    paths: pathsFor(homePath),
    ogImageAlt: t("ogImageAlt"),
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <JsonLd locale={locale} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Services locale={locale} />
      <Projects locale={locale} />
      <TechStack locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
