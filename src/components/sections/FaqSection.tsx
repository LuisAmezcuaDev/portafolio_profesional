import { ChevronDown, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { priceVariables, fillVariables } from "@/config/pricing";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappOrContact } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { ContactInline } from "@/components/contact/ContactStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqSectionProps {
  locale: Locale;
  items: readonly FaqItem[];
  /** id de la <section>; "faq" en la página de inicio para el menú. */
  id?: string;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

/**
 * Preguntas frecuentes con <details> (funciona sin JavaScript y es accesible con teclado).
 * Los textos pueden usar variables de precio como {landing} o {renewal} (ver src/config/pricing.ts).
 * Incluye datos estructurados FAQPage con el mismo contenido visible.
 */
export async function FaqSection({ locale, items, id = "faq", title, subtitle, eyebrow, className }: FaqSectionProps) {
  const t = await getTranslations({ locale, namespace: "Faq" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const vars = priceVariables(locale);
  const filled = items.map((item) => ({ q: fillVariables(item.q, vars), a: fillVariables(item.a, vars) }));
  const ask = whatsappOrContact(locale, t("whatsapp"));
  const headingId = `${id}-title`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: filled.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-28", className)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            id={headingId}
            eyebrow={eyebrow ?? t("eyebrow")}
            title={title ?? t("title")}
            subtitle={subtitle ?? t("subtitle")}
            className="mb-8 sm:mb-8"
          />
          <p className="font-semibold text-ice">{t("moreQuestions")}</p>
          <ButtonLink
            href={ask.href}
            external={ask.external}
            newTabLabel={tCommon("opensInNewTab")}
            variant="secondary"
            className="mt-4"
            icon={<MessageCircle size={16} aria-hidden="true" />}
          >
            {t("askWhatsapp")}
          </ButtonLink>
          <ContactInline locale={locale} showIntro={false} className="mt-5 sm:flex-col sm:items-start sm:gap-1" />
        </div>

        <div className="divide-y divide-white/10 rounded-card border border-white/10 bg-white/[0.03]">
          {filled.map((item) => (
            <details key={item.q} className="group px-5 sm:px-7">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ice transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-accent"
                />
              </summary>
              <p className="pb-5 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
