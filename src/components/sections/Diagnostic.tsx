import { Check, Gift, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappOrContact } from "@/lib/utils";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";

/** Gancho principal: diagnóstico SEO gratuito por WhatsApp. */
export async function Diagnostic({ locale, className }: { locale: Locale; className?: string }) {
  const t = await getTranslations({ locale, namespace: "Diagnostic" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const points = t.raw("points") as string[];
  const cta = whatsappOrContact(locale, t("whatsapp"));

  return (
    <section id="diagnostic" aria-labelledby="diagnostic-title" className={cn("py-14 sm:py-20", className)}>
      <div className="container-page">
        <BentoCard featured interactive={false} className="grid gap-10 border-success/25 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-success/10 blur-3xl"
          />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold tracking-wider text-success uppercase">
              <Gift size={14} aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="diagnostic-title" className="mt-5 text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">{t("text")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <ButtonLink
                href={cta.href}
                external={cta.external}
                newTabLabel={tCommon("opensInNewTab")}
                size="lg"
                icon={<MessageCircle size={18} aria-hidden="true" />}
              >
                {t("cta")}
              </ButtonLink>
              <span className="text-sm">{t("note")}</span>
            </div>
          </div>
          <div className="relative">
            <ul className="grid gap-3">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/60 p-4 text-ice/90">
                  <Check size={18} aria-hidden="true" className="shrink-0 text-success" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">{t("delivery")}</p>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
