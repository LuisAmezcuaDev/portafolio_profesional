import { Mail, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { cn, externalLinkProps, formatPhone, whatsappUrl } from "@/lib/utils";

interface ContactLinks {
  whatsapp: { href: string; label: string } | null;
  email: { href: string; label: string } | null;
}

/** WhatsApp y correo reales, listos para mostrarse como texto visible. */
async function getContactLinks(locale: Locale): Promise<ContactLinks> {
  const t = await getTranslations({ locale, namespace: "Contact" });
  const wa = whatsappUrl(t("whatsappMessage"));
  const { email } = siteConfig.contact;
  return {
    whatsapp: wa ? { href: wa, label: formatPhone(siteConfig.contact.whatsappNumber) } : null,
    email: email ? { href: `mailto:${email}`, label: email } : null,
  };
}

const chipClass =
  "group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/10 bg-ink/60 backdrop-blur-md py-2 pr-5 pl-2 transition-colors hover:border-gold/50";

/** Botón tipo píldora con el dato de contacto visible. */
function ContactChip({
  href,
  label,
  kind,
  kindLabel,
  newTabLabel,
}: {
  href: string;
  label: string;
  kind: "whatsapp" | "email";
  kindLabel: string;
  newTabLabel: string;
}) {
  const external = kind === "whatsapp";
  return (
    <a href={href} className={chipClass} {...(external ? externalLinkProps : {})}>
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-full",
          kind === "whatsapp" ? "bg-success/15 text-success" : "bg-accent/15 text-accent",
        )}
      >
        {kind === "whatsapp" ? <MessageCircle size={18} /> : <Mail size={18} />}
      </span>
      <span className="leading-tight">
        <span className="block text-[0.7rem] font-semibold tracking-wider text-muted uppercase">{kindLabel}</span>
        <span className="block font-semibold text-ice transition-colors group-hover:text-accent">{label}</span>
      </span>
      {external ? <span className="sr-only">({newTabLabel})</span> : null}
    </a>
  );
}

/** Franja de contacto directo (entre secciones). */
export async function ContactStrip({ locale, className }: { locale: Locale; className?: string }) {
  const t = await getTranslations({ locale, namespace: "ContactStrip" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const { whatsapp, email } = await getContactLinks(locale);
  if (!whatsapp && !email) return null;

  return (
    <aside aria-label={t("title")} className={cn("py-6 sm:py-8", className)}>
      <div className="container-page">
        <div className="reveal flex flex-col gap-6 rounded-card border border-white/10 bg-gradient-to-r from-panel to-white/[0.02] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-bold text-ice sm:text-xl">{t("title")}</p>
            <p className="mt-1 text-sm">{t("text")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsapp ? (
              <ContactChip href={whatsapp.href} label={whatsapp.label} kind="whatsapp" kindLabel={t("whatsapp")} newTabLabel={tCommon("opensInNewTab")} />
            ) : null}
            {email ? (
              <ContactChip href={email.href} label={email.label} kind="email" kindLabel={t("email")} newTabLabel={tCommon("opensInNewTab")} />
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Línea compacta "O escríbeme directo: +52 ... · correo" para tarjetas de CTA. */
export async function ContactInline({ locale, className, showIntro = true }: { locale: Locale; className?: string; showIntro?: boolean }) {
  const t = await getTranslations({ locale, namespace: "ContactStrip" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const { whatsapp, email } = await getContactLinks(locale);
  if (!whatsapp && !email) return null;

  const linkClass = "inline-flex min-h-9 items-center gap-2 font-semibold text-ice transition-colors hover:text-accent";

  return (
    <div className={cn("flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5", className)}>
      {showIntro ? <span>{t("inline")}</span> : null}
      {whatsapp ? (
        <a href={whatsapp.href} className={linkClass} {...externalLinkProps}>
          <MessageCircle size={16} aria-hidden="true" className="text-success" />
          <span className="sr-only">{t("whatsapp")}: </span>
          {whatsapp.label}
          <span className="sr-only">({tCommon("opensInNewTab")})</span>
        </a>
      ) : null}
      {email ? (
        <a href={email.href} className={linkClass}>
          <Mail size={16} aria-hidden="true" className="text-accent" />
          <span className="sr-only">{t("email")}: </span>
          {email.label}
        </a>
      ) : null}
    </div>
  );
}
