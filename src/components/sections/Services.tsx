import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { services } from "@/config/content";
import { currentMonthlyPrice, formatPrice, monthlyPlans, packagesFor } from "@/config/pricing";
import { servicePath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { ServiceId } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Proporciones del Bento Grid: los dos servicios principales arriba, el resto en tercios. */
const layout: Record<ServiceId, string> = {
  websites: "lg:col-span-3",
  web: "lg:col-span-3",
  seo: "lg:col-span-2",
  apps: "lg:col-span-2",
  maintenance: "lg:col-span-2",
};

/** Precio "desde" de cada servicio, o null si se cotiza a la medida. */
function startingPrice(id: ServiceId): { amount: number; period: "once" | "month" } | null {
  if (id === "maintenance") {
    return { amount: Math.min(...monthlyPlans.map((plan) => currentMonthlyPrice(plan))), period: "month" };
  }
  const list = packagesFor(id);
  if (list.length === 0) return null;
  return { amount: Math.min(...list.map((item) => item.price)), period: "once" };
}

export async function Services({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="grid gap-4 lg:grid-cols-6 lg:gap-5">
          {services.map(({ id, icon: Icon, featured }) => {
            const price = startingPrice(id);
            return (
              <BentoCard key={id} as="li" featured={featured} className={cn("group/card flex flex-col", layout[id])}>
                <article aria-labelledby={`service-${id}`} className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <CardIcon>
                      <Icon size={20} />
                    </CardIcon>
                    {id === "websites" ? <Badge tone="accent">{t("featuredBadge")}</Badge> : null}
                  </div>

                  <h3 id={`service-${id}`} className={cn("mt-6 font-bold text-balance text-ice", featured ? "text-2xl" : "text-xl")}>
                    <a
                      href={servicePath(locale, id)}
                      className="transition-colors after:absolute after:inset-0 after:rounded-card after:content-[''] hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                    >
                      {t(`items.${id}.title`)}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-accent">{t(`items.${id}.tech`)}</p>
                  <p className="mt-4 leading-relaxed">{t(`items.${id}.ideal`)}</p>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <p>
                      {price ? (
                        <>
                          <span className="block text-xs">{t("fromLabel")}</span>
                          <span className="text-xl font-extrabold text-ice">{formatPrice(price.amount, locale)}</span>{" "}
                          <span className="text-xs">
                            {t("plusTax")}
                            {price.period === "month" ? ` ${t("perMonth")}` : ""}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-semibold text-ice/90">{t("quoteLabel")}</span>
                      )}
                    </p>
                    <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      {t("viewDetails")}
                      <ArrowRight size={16} className="transition-transform group-hover/card:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </BentoCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
