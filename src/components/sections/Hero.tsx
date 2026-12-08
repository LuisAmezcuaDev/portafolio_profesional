import { ArrowDown, Check, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { sectionHref, whatsappOrContact } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { StatusDot } from "@/components/ui/Badge";
import { ContactInline } from "@/components/contact/ContactStrip";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Hero" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const whatsapp = whatsappOrContact(locale, t("whatsappMessage"));
  const highlights = t.raw("highlights") as string[];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-ink"
      />

      <div className="container-page flex min-h-[88svh] flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24">
        {siteConfig.available ? (
          <p className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-success/25 bg-success/10 px-3.5 py-1.5 text-xs font-medium text-success sm:text-sm">
            <StatusDot />
            {t("badge")}
          </p>
        ) : null}

        <h1
          id="hero-title"
          className="max-w-4xl text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-balance text-ice sm:text-6xl lg:text-7xl"
        >
          {siteConfig.name}
        </h1>

        <p className="mt-5 text-lg font-semibold text-accent sm:text-2xl">{t("role")}</p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">{t("valueProp")}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href={whatsapp.href}
            external={whatsapp.external}
            newTabLabel={tCommon("opensInNewTab")}
            size="lg"
            icon={<MessageCircle size={18} aria-hidden="true" />}
          >
            {t("ctaPrimary")}
          </ButtonLink>
          <ButtonLink
            href={sectionHref(locale, "services")}
            variant="secondary"
            size="lg"
            icon={<ArrowDown size={18} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />}
            iconPosition="end"
          >
            {t("ctaSecondary")}
          </ButtonLink>
        </div>

        <ContactInline locale={locale} className="mt-6" />

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <Check size={16} aria-hidden="true" className="text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
