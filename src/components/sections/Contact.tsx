import { ArrowUpRight, MessageCircle, Mail, Globe } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { externalLinkProps, getContactChannels, whatsappUrl } from "@/lib/utils";
import { BentoCard } from "@/components/ui/BentoCard";
import { ButtonLink } from "@/components/ui/Button";
import { ChannelIcon } from "@/components/ui/ChannelIcon";

export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Contact" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const message = t("whatsappMessage");
  const channels = getContactChannels(message);
  const wa = whatsappUrl(message);
  const email = channels.find((channel) => channel.network === "email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <BentoCard featured interactive={false} className="px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 size-80 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t("eyebrow")}</p>
              <h2 id="contact-title" className="text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl lg:text-5xl">
                {t("title")}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{t("description")}</p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                {wa ? (
                  <ButtonLink
                    href={wa}
                    external
                    newTabLabel={tCommon("opensInNewTab")}
                    size="lg"
                    icon={<MessageCircle size={18} aria-hidden="true" />}
                  >
                    {t("cta")}
                  </ButtonLink>
                ) : email ? (
                  <ButtonLink href={email.href} size="lg" icon={<Mail size={18} aria-hidden="true" />}>
                    {t("ctaFallback")}
                  </ButtonLink>
                ) : null}
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-sm">
                <Globe size={16} aria-hidden="true" className="text-success" />
                {t("remote")}
              </p>
            </div>

            {channels.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {channels.map((channel) => (
                  <li key={channel.network}>
                    <a
                      href={channel.href}
                      {...(channel.external ? externalLinkProps : {})}
                      className="group flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-ink/60 p-5 transition-colors hover:border-sky-400/40"
                    >
                      <span className="flex items-center justify-between">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                          <ChannelIcon network={channel.network} size={18} />
                        </span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        />
                      </span>
                      <span>
                        <span className="block font-semibold text-ice">{t(`channels.${channel.network}`)}</span>
                        <span className="mt-1 block text-sm">{t(`channelHints.${channel.network}`)}</span>
                        <span className="mt-2 block truncate text-xs text-muted/80">{channel.display}</span>
                      </span>
                      {channel.external ? <span className="sr-only">({tCommon("opensInNewTab")})</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
