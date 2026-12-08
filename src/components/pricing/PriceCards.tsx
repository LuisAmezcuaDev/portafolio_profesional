import { Check, Clock, MessageCircle, Minus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { fillVariables, formatPrice, priceVariables, type PackageDefinition } from "@/config/pricing";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappOrContact } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";

interface FeatureListsProps {
  includes: string[];
  excludes: string[];
  includesLabel: string;
  excludesLabel: string;
  compact?: boolean;
}

function FeatureLists({ includes, excludes, includesLabel, excludesLabel, compact = false }: FeatureListsProps) {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{includesLabel}</p>
        <ul className="mt-3 grid gap-2.5">
          {includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ice/90">
              <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {!compact && excludes.length > 0 ? (
        <div>
          <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">{excludesLabel}</p>
          <ul className="mt-3 grid gap-2">
            {excludes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                <Minus size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-muted/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

interface PackageCardProps {
  locale: Locale;
  item: PackageDefinition;
  /** compact: sin lista de "No incluye" (para la página de inicio). */
  compact?: boolean;
  className?: string;
  as?: "li" | "div";
}

/** Tarjeta de paquete con precio, qué incluye, qué no incluye, entrega y CTA a WhatsApp. */
export async function PackageCard({ locale, item, compact = false, className, as = "li" }: PackageCardProps) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const vars = priceVariables(locale);
  const price = formatPrice(item.price, locale);
  const name = t(`packages.${item.id}.name`);
  const fill = (list: string[]) => list.map((text) => fillVariables(text, vars));
  const cta = whatsappOrContact(locale, t("whatsappPackage", { name, price }));

  return (
    <BentoCard as={as} featured={item.recommended} className={cn("flex flex-col", className)}>
      <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-ice">{name}</h3>
        {item.recommended ? <Badge tone="accent">{t("recommended")}</Badge> : null}
      </div>
      <p className="mt-2 text-sm leading-relaxed">{t(`packages.${item.id}.tagline`)}</p>

      <p className="mt-6 text-sm">{t("from")}</p>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-extrabold tracking-tight text-ice sm:text-4xl">{price}</span>
        <span className="text-sm font-medium">{t("plusTax")}</span>
      </p>
      <p className="mt-1 text-xs">{t("oneTime")}</p>

      <p className="mt-5 inline-flex items-center gap-2 text-sm text-ice/90">
        <Clock size={16} aria-hidden="true" className="text-accent" />
        {t("deliveryLabel")}: {t("deliveryValue", { days: item.deliveryDays })}
      </p>

      <div className="mt-6 flex-1 border-t border-white/10 pt-6">
        <FeatureLists
          includes={fill(t.raw(`packages.${item.id}.includes`) as string[])}
          excludes={fill(t.raw(`packages.${item.id}.excludes`) as string[])}
          includesLabel={t("includesLabel")}
          excludesLabel={t("excludesLabel")}
          compact={compact}
        />
      </div>

      <ButtonLink
        href={cta.href}
        external={cta.external}
        newTabLabel={tCommon("opensInNewTab")}
        variant={item.recommended ? "primary" : "secondary"}
        className="mt-8 w-full"
        icon={<MessageCircle size={16} aria-hidden="true" />}
      >
        {t("choose")}
      </ButtonLink>
    </BentoCard>
  );
}

/** Lista de condiciones (IVA, forma de pago, hosting, renovación, cambios, tiempos). */
export async function Conditions({ locale, className }: { locale: Locale; className?: string }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const vars = priceVariables(locale);
  const items = (t.raw("conditions") as string[]).map((text) => fillVariables(text, vars));

  return (
    <BentoCard interactive={false} className={className}>
      <h3 className="text-lg font-bold text-ice">{t("conditionsTitle")}</h3>
      <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ice/90">
            <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
