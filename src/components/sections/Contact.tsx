import { ArrowUpRight, Globe, Mail, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { externalLinkProps, getContactChannels, whatsappUrl } from "@/lib/utils";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { ChannelIcon } from "@/components/ui/ChannelIcon";

/** Temas rápidos: cada uno abre WhatsApp con un mensaje distinto ya escrito. */
const topics = ["website", "store", "diagnostic", "plan", "apps", "other"] as const;

export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Contact" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const message = t("whatsappMessage");
  const channels = getContactChannels(message);
  const wa = whatsappUrl(message);
  const { email } = siteConfig.contact;
  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent(t("emailSubject"))}&body=${encodeURIComponent(t("emailBody"))}`
    : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <BentoCard featured interactive={false} className="px-6 py-12 sm:px-12 sm:py-16 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-0 size-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t("eyebrow")}</p>
              <h2 id="contact-title" className="text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl lg:text-5xl">
                {t("title")}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{t("description")}</p>

              {wa ? (
                <ButtonLink
                  href={wa}
                  external
                  newTabLabel={tCommon("opensInNewTab")}
                  size="lg"
                  className="mt-9"
                  icon={<MessageCircle size={18} aria-hidden="true" />}
                >
                  {t("cta")}
                </ButtonLink>
              ) : null}

              <p className="mt-8 inline-flex items-center gap-2 text-sm">
                <Globe size={16} aria-hidden="true" className="text-success" />
                {t("remote")}
              </p>

              {channels.length > 0 ? (
                <>
                  <p className="mt-10 text-xs font-semibold tracking-wider text-ice/80 uppercase">{t("orChannels")}</p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {channels.map((channel) => {
                      const main = channel.network === "whatsapp" || channel.network === "email";
                      return (
                        <li key={channel.network} className={main ? "sm:col-span-2" : undefined}>
                          <a
                            href={channel.href}
                            {...(channel.external ? externalLinkProps : {})}
                            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/60 p-3.5 transition-colors hover:border-sky-400/40"
                          >
                            <span
                              className={
                                main
                                  ? "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent"
                                  : "inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-muted"
                              }
                            >
                              <ChannelIcon network={channel.network} size={main ? 20 : 16} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-xs font-semibold tracking-wider text-muted uppercase">
                                {t(`channels.${channel.network}`)}
                              </span>
                              <span className={main ? "block text-lg font-bold text-ice" : "block truncate text-sm font-semibold text-ice"}>
                                {channel.display}
                              </span>
                            </span>
                            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted group-hover:text-accent" />
                            {channel.external ? <span className="sr-only">({tCommon("opensInNewTab")})</span> : null}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : null}
            </div>

            {wa || mailto ? (
              <div className="rounded-card border border-white/10 bg-ink/50 p-6 sm:p-8">
                <h3 className="text-xl font-bold text-ice">{t("quickTitle")}</h3>
                {wa ? (
                  <>
                    <p className="mt-1.5 text-sm leading-relaxed">{t("quickText")}</p>
                    <ul className="mt-6 grid gap-2.5">
                      {topics.map((topic) => (
                        <li key={topic}>
                          <a
                            href={whatsappUrl(t(`topics.${topic}.message`)) ?? wa}
                            {...externalLinkProps}
                            className="group flex min-h-13 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-success/50 hover:bg-success/5"
                          >
                            <MessageCircle size={18} aria-hidden="true" className="shrink-0 text-success" />
                            <span className="flex-1 font-semibold text-ice">{t(`topics.${topic}.label`)}</span>
                            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-success" />
                            <span className="sr-only">({tCommon("opensInNewTab")})</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {mailto && email ? (
                  <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 pt-5 text-sm">
                    <span>{t("quickEmail")}</span>
                    <a href={mailto} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-sky-300">
                      <Mail size={16} aria-hidden="true" />
                      {email}
                    </a>
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
