import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { currentMonthlyPrice, formatPrice, isLaunchActive, monthlyPlans, packages } from "@/config/pricing";
import { pricingPath, servicePath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Conditions, PackageCard } from "@/components/pricing/PriceCards";

/** Sección de precios de la página de inicio: paquetes, mantenimiento y condiciones. */
export async function Pricing({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tServices = await getTranslations({ locale, namespace: "Services" });
  const plansFrom = Math.min(...monthlyPlans.map((plan) => currentMonthlyPrice(plan)));
  const featured = monthlyPlans.find((plan) => plan.featured);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading id="pricing-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} className="mb-0 sm:mb-0" />
          <ButtonLink
            href={pricingPath(locale)}
            variant="secondary"
            className="hidden shrink-0 md:inline-flex"
            icon={<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
            iconPosition="end"
          >
            {t("viewAll")}
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-3 lg:gap-5">
          {packages.map((item) => (
            <PackageCard key={item.id} locale={locale} item={item} compact />
          ))}
        </ul>

        <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-[1fr_1fr] lg:gap-5">
          <BentoCard className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-ice">{t("maintenanceTitle")}</h3>
              <p className="mt-1 text-sm">
                {t("plansFromLabel")} {formatPrice(plansFrom, locale)} {t("plusTax")} {t("perMonth")}
              </p>
              {featured && isLaunchActive(featured) ? (
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-success">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                  {t("growthHighlight", { price: formatPrice(currentMonthlyPrice(featured), locale) })}
                </p>
              ) : null}
            </div>
            <a
              href={servicePath(locale, "maintenance")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300"
            >
              {t("viewService")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </BentoCard>
          <BentoCard className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-ice">{t("otherTitle")}</h3>
              <p className="mt-1 text-sm leading-relaxed">{t("otherText")}</p>
            </div>
            <a
              href={servicePath(locale, "seo")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-sky-300"
            >
              {tServices("items.seo.title")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </BentoCard>
        </div>

        <Conditions locale={locale} className="mt-4 lg:mt-5" />

        <ButtonLink
          href={pricingPath(locale)}
          variant="secondary"
          className="mt-8 w-full md:hidden"
          icon={<ArrowRight size={16} aria-hidden="true" />}
          iconPosition="end"
        >
          {t("viewAll")}
        </ButtonLink>
      </div>
    </section>
  );
}
