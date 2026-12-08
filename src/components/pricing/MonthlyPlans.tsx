import { Check, Gift, MessageCircle, Minus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  currentMonthlyPrice,
  fillVariables,
  formatPrice,
  isLaunchActive,
  monthlyPlans,
  prepayOptions,
  prepayQuote,
  priceVariables,
  type PlanDefinition,
} from "@/config/pricing";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappOrContact } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";

type PricingT = Awaited<ReturnType<typeof getTranslations<"Pricing">>>;

/** Fecha de fin de la oferta en formato largo ("31 de marzo de 2027"). */
export function formatLaunchDate(until: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${until}T12:00:00Z`),
  );
}

/** Lista "Incluye" de una tarjeta, generada a partir de las características del plan. */
function planIncludes(plan: PlanDefinition, t: PricingT): string[] {
  const f = plan.features;
  const items = [t("features.care.card"), t("features.changes.card", { n: f.changes })];
  if (f.articles > 0) items.push(t("features.articles.card", { n: f.articles }));
  if (f.pages > 0) items.push(t("features.pages.card", { n: f.pages }));
  if (f.gbpPosts > 0) items.push(t("features.gbpPosts.card", { n: f.gbpPosts }));
  if (f.report !== "none") items.push(t(`features.report.cards.${f.report}`));
  if (f.keywords) items.push(t("features.keywords.card"));
  if (f.technical !== "none") items.push(t(`features.technical.cards.${f.technical}`));
  if (f.contentPlan !== "none") items.push(t(`features.contentPlan.cards.${f.contentPlan}`));
  if (f.calls > 0) items.push(t("features.calls.card", { n: f.calls }));
  items.push(f.prioritySupport ? t("features.support.cardPriority") : t("features.support.cardNormal"));
  return items;
}

/** Tarjeta de plan mensual con precio (o precio de lanzamiento), pago por adelantado y bonos. */
export async function PlanCard({ locale, plan, className }: { locale: Locale; plan: PlanDefinition; className?: string }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const launch = isLaunchActive(plan) && plan.launch ? plan.launch : null;
  const monthly = currentMonthlyPrice(plan);
  const name = t(`plansList.${plan.id}.name`);
  const cta = whatsappOrContact(locale, t("whatsappPlan", { name, price: formatPrice(monthly, locale) }));
  const quotes = prepayOptions.map((option) => prepayQuote(plan, option.months, option.discount));

  return (
    <BentoCard
      as="li"
      featured={plan.featured}
      className={cn("flex flex-col", plan.featured && "border-accent/50 ring-1 ring-accent/30", className)}
    >
      <div className="flex min-h-7 flex-wrap items-center gap-2">
        {plan.featured ? <Badge tone="accent">{t("featuredBadge")}</Badge> : null}
        {launch ? <Badge tone="success">{t("launchBadge")}</Badge> : null}
      </div>
      <h3 className="mt-3 text-xl font-bold text-ice">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed">{t(`plansList.${plan.id}.tagline`)}</p>

      <div className="mt-6">
        {launch ? (
          <p className="text-sm">
            <span className="sr-only">{t("regularPrice", { price: formatPrice(plan.price, locale) })}. </span>
            <s aria-hidden="true" className="text-muted/80">
              {formatPrice(plan.price, locale)}
            </s>
          </p>
        ) : null}
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-3xl font-extrabold tracking-tight text-ice">{formatPrice(monthly, locale)}</span>
          <span className="text-sm font-medium">
            {t("plusTax")} {t("perMonthShort")}
          </span>
        </p>
        {launch ? (
          <p className="mt-1 text-xs font-medium text-success">{t("launchUntil", { date: formatLaunchDate(launch.until, locale) })}</p>
        ) : null}
        <p className="mt-2 text-xs">{plan.content ? t("recommendedTerm") : t("monthToMonth")}</p>
      </div>

      <div className="mt-6 flex-1 border-t border-white/10 pt-6">
        <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("includesLabel")}</p>
        <ul className="mt-3 grid gap-2.5">
          {planIncludes(plan, t).map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ice/90">
              <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-ink/60 p-4">
        <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("prepayTitle")}</p>
        <ul className="mt-2.5 grid gap-1.5 text-sm">
          {quotes.map((quote) => (
            <li key={quote.months}>
              <span className="font-semibold text-ice">
                {t("prepayLine", { months: quote.months, total: formatPrice(quote.total, locale) })}
              </span>
              {quote.savings > 0 ? (
                <span className="text-success"> · {t("prepaySave", { savings: formatPrice(quote.savings, locale) })}</span>
              ) : null}
            </li>
          ))}
        </ul>
        {plan.content ? (
          <ul className="mt-3 grid gap-1.5 border-t border-white/10 pt-3 text-xs leading-snug text-ice/90">
            <li className="flex items-start gap-2">
              <Gift size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
              {t("bonusAudit")}
            </li>
            {plan.bonusArticlesOn6Months > 0 ? (
              <li className="flex items-start gap-2">
                <Gift size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
                {t("bonusArticle", { n: plan.bonusArticlesOn6Months })}
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>

      <ButtonLink
        href={cta.href}
        external={cta.external}
        newTabLabel={tCommon("opensInNewTab")}
        variant={plan.featured ? "primary" : "secondary"}
        className="mt-6 w-full"
        icon={<MessageCircle size={16} aria-hidden="true" />}
      >
        {t("choosePlan")}
      </ButtonLink>
    </BentoCard>
  );
}

/** Tabla comparativa de los planes mensuales. En celular se desplaza horizontalmente. */
export async function PlansComparison({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const no = <Minus size={16} aria-label={t("no")} className="mx-auto text-muted/60" />;
  const yes = <Check size={16} aria-label={t("yes")} className="mx-auto text-success" />;
  const count = (n: number) => (n > 0 ? <span className="font-semibold text-ice">{n}</span> : no);

  const rows: Array<{ label: string; cell: (plan: PlanDefinition) => React.ReactNode }> = [
    { label: t("features.care.label"), cell: () => yes },
    { label: t("features.changes.label"), cell: (p) => count(p.features.changes) },
    { label: t("features.articles.label"), cell: (p) => count(p.features.articles) },
    { label: t("features.pages.label"), cell: (p) => count(p.features.pages) },
    { label: t("features.gbpPosts.label"), cell: (p) => count(p.features.gbpPosts) },
    { label: t("features.report.label"), cell: (p) => (p.features.report === "none" ? no : t(`features.report.values.${p.features.report}`)) },
    { label: t("features.keywords.label"), cell: (p) => (p.features.keywords ? yes : no) },
    { label: t("features.technical.label"), cell: (p) => (p.features.technical === "none" ? no : t(`features.technical.values.${p.features.technical}`)) },
    { label: t("features.contentPlan.label"), cell: (p) => (p.features.contentPlan === "none" ? no : t(`features.contentPlan.values.${p.features.contentPlan}`)) },
    { label: t("features.calls.label"), cell: (p) => (p.features.calls > 0 ? t("features.calls.value", { n: p.features.calls }) : no) },
    { label: t("features.support.label"), cell: (p) => (p.features.prioritySupport ? t("features.support.priority") : t("features.support.normal")) },
    { label: t("bonusAudit"), cell: (p) => (p.content ? yes : no) },
  ];

  return (
    <div className="overflow-x-auto rounded-card border border-white/10 bg-white/[0.03]" tabIndex={0} role="region" aria-label={t("compareCaption")}>
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <caption className="sr-only">{t("compareCaption")}</caption>
        <thead>
          <tr className="border-b border-white/10">
            <th scope="col" className="px-5 py-4 text-left text-xs font-semibold tracking-wider text-ice/80 uppercase">
              {t("featureColumn")}
            </th>
            {monthlyPlans.map((plan) => (
              <th key={plan.id} scope="col" className={cn("px-4 py-4 text-center", plan.featured && "bg-accent/10")}>
                <span className="block font-bold text-ice">{t(`plansList.${plan.id}.name`)}</span>
                <span className="mt-0.5 block text-xs font-medium">
                  {formatPrice(currentMonthlyPrice(plan), locale)} {t("perMonthShort")}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-white/5 last:border-b-0">
              <th scope="row" className="px-5 py-3.5 text-left font-medium text-ice/90">
                {row.label}
              </th>
              {monthlyPlans.map((plan) => (
                <td key={plan.id} className={cn("px-4 py-3.5 text-center", plan.featured && "bg-accent/5")}>
                  {row.cell(plan)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Bloque completo de planes mensuales: tarjetas, comparación, reglas y renovación básica. */
export async function MonthlyPlansBlock({ locale, showComparison = true }: { locale: Locale; showComparison?: boolean }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const vars = priceVariables(locale);

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {monthlyPlans.map((plan) => (
          <PlanCard key={plan.id} locale={locale} plan={plan} />
        ))}
      </ul>

      {showComparison ? (
        <div className="mt-12">
          <h3 className="mb-5 text-2xl font-bold tracking-tight text-ice">{t("compareTitle")}</h3>
          <PlansComparison locale={locale} />
        </div>
      ) : null}

      <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
        <BentoCard interactive={false}>
          <h3 className="text-lg font-bold text-ice">{t("rulesTitle")}</h3>
          <ul className="mt-4 grid gap-2.5">
            {(t.raw("rules") as string[]).map((rule) => (
              <li key={rule} className="flex items-start gap-2.5 text-sm leading-snug text-ice/90">
                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed">{t("smallChange")}</p>
        </BentoCard>
        <BentoCard interactive={false}>
          <h3 className="text-lg font-bold text-ice">{t("renewalTitle")}</h3>
          <p className="mt-3 text-sm leading-relaxed">{fillVariables(t.raw("renewalText") as string, vars)}</p>
        </BentoCard>
      </div>
    </>
  );
}
