import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("notFoundTitle"), robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "NotFound" });

  return (
    <section aria-labelledby="not-found-title" className="relative isolate">
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0 -z-10" />
      <div className="container-page flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent">{t("code")}</p>
        <h1 id="not-found-title" className="mt-4 text-4xl font-extrabold tracking-tight text-ice sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-lg text-lg">{t("description")}</p>
        <ButtonLink href={`/${locale}`} className="mt-10" icon={<ArrowLeft size={16} aria-hidden="true" />}>
          {t("cta")}
        </ButtonLink>
      </div>
    </section>
  );
}
