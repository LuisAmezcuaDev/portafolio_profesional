import { ArrowRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { services } from "@/config/content";
import { servicePath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappOrContact } from "@/lib/utils";
import type { ServiceId } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const layout: Record<ServiceId, string> = {
  web: "lg:col-span-12",
  seo: "lg:col-span-7",
  apps: "lg:col-span-5",
};

export async function Services({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {services.map(({ id, icon: Icon, featured }) => {
            const deliverables = t.raw(`items.${id}.deliverables`) as string[];
            const modes = t.raw(`items.${id}.modes`) as string[];
            const price = t(`items.${id}.price`);
            const cta = whatsappOrContact(locale, t(`items.${id}.whatsappMessage`));

            return (
              <BentoCard key={id} as="li" featured={featured} className={cn("flex flex-col", layout[id], featured && "lg:p-10")}>
                <article
                  aria-labelledby={`service-${id}`}
                  className={cn("flex h-full flex-col", featured && "lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-12")}
                >
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-3">
                      <CardIcon>
                        <Icon size={20} />
                      </CardIcon>
                      {featured ? <Badge tone="accent">{t("featuredBadge")}</Badge> : null}
                    </div>

                    <h3
                      id={`service-${id}`}
                      className={cn("mt-6 font-bold text-balance text-ice", featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}
                    >
                      <a href={servicePath(locale, id)} className="transition-colors hover:text-accent">
                        {t(`items.${id}.title`)}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm font-medium text-accent">{t(`items.${id}.tech`)}</p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("idealLabel")}</p>
                      <p className="mt-2 leading-relaxed">{t(`items.${id}.ideal`)}</p>
                    </div>

                    {price ? (
                      <div className="mt-8 rounded-2xl border border-white/10 bg-ink/60 p-5">
                        <p className="text-lg font-bold text-ice sm:text-xl">{price}</p>
                        <p className="mt-1.5 text-sm leading-relaxed">{t(`items.${id}.priceNote`)}</p>
                      </div>
                    ) : null}

                    {featured ? (
                      <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-3 lg:flex">
                      <ButtonLink
                        href={cta.href}
                        external={cta.external}
                        newTabLabel={tCommon("opensInNewTab")}
                        className="w-fit"
                        icon={<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
                        iconPosition="end"
                      >
                        {t(`items.${id}.cta`)}
                      </ButtonLink>
                      <a
                        href={servicePath(locale, id)}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ice transition-colors hover:text-accent"
                      >
                        {t("viewDetails")}
                      </a>
                      </div>
                    ) : null}
                  </div>

                  <div className={cn("mt-8 flex flex-1 flex-col", featured && "lg:mt-0")}>
                    <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("includesLabel")}</p>
                    <ul className={cn("mt-4 grid gap-x-6 gap-y-3", featured ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : "sm:grid-cols-2")}>
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-snug">
                          <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {modes.length > 0 ? (
                      <div className="mt-8">
                        <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("modeLabel")}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {modes.map((mode) => (
                            <Badge key={mode} as="li">
                              {mode}
                            </Badge>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className={cn("mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6", featured && "lg:hidden")}>
                      <ButtonLink
                        href={cta.href}
                        external={cta.external}
                        newTabLabel={tCommon("opensInNewTab")}
                        variant={featured ? "primary" : "secondary"}
                        className="w-full sm:w-fit"
                        icon={<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
                        iconPosition="end"
                      >
                        {t(`items.${id}.cta`)}
                      </ButtonLink>
                      <a
                        href={servicePath(locale, id)}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ice transition-colors hover:text-accent"
                      >
                        {t("viewDetails")}
                      </a>
                    </div>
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
