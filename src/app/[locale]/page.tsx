import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { homePath, pathsFor } from "@/config/routes";
import { buildPageMetadata } from "@/lib/seo";
import { About } from "@/components/sections/About";
import { ContactStrip } from "@/components/contact/ContactStrip";
import { Contact } from "@/components/sections/Contact";
import { Diagnostic } from "@/components/sections/Diagnostic";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { Pricing } from "@/components/sections/Pricing";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { JsonLd } from "@/components/seo/JsonLd";

// Los precios de lanzamiento vencen por fecha: la página se regenera cada 24 horas.
export const revalidate = 86400;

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
  const tFaq = await getTranslations({ locale, namespace: "Faq" });

  return (
    <>
      <JsonLd locale={locale} />
      <Hero locale={locale} />
      <About locale={locale} />
      <ContactStrip locale={locale} />
      <Services locale={locale} />
      <Pricing locale={locale} />
      <Diagnostic locale={locale} />
      <Projects locale={locale} />
      <TechStack locale={locale} />
      <FaqSection locale={locale} items={tFaq.raw("general") as FaqItem[]} />
      <Contact locale={locale} />
    </>
  );
}
