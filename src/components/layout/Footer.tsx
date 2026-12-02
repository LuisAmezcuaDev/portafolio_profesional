import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { mainNavigation } from "@/config/navigation";
import { services } from "@/config/content";
import { projectsPath, servicePath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { externalLinkProps, getContactChannels, sectionHref } from "@/lib/utils";
import { ChannelIcon } from "@/components/ui/ChannelIcon";
import { Logo } from "./Logo";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tContact = await getTranslations({ locale, namespace: "Contact" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tServices = await getTranslations({ locale, namespace: "Services" });

  const channels = getContactChannels(tContact("whatsappMessage"));

  return (
    <footer className="border-t border-white/10">
      <div className="container-page grid gap-10 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_0.9fr]">
        <div className="max-w-sm">
          <Logo href={`/${locale}`} label={tCommon("brandHome")} />
          <p className="mt-4 text-sm leading-relaxed">{t("tagline")}</p>
        </div>

        <nav aria-label={t("navTitle")}>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-ice uppercase">{t("navTitle")}</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
            {mainNavigation.map((item) => (
              <li key={item.id}>
                <a href={sectionHref(locale, item.id)} className="text-sm transition-colors hover:text-accent">
                  {tNav(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("servicesTitle")}>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-ice uppercase">{t("servicesTitle")}</p>
          <ul className="grid gap-y-2">
            {services.map(({ id }) => (
              <li key={id}>
                <a href={servicePath(locale, id)} className="text-sm transition-colors hover:text-accent">
                  {tServices(`items.${id}.title`)}
                </a>
              </li>
            ))}
            <li>
              <a href={projectsPath(locale)} className="text-sm transition-colors hover:text-accent">
                {t("projectsLink")}
              </a>
            </li>
          </ul>
        </nav>

        {channels.length > 0 ? (
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-ice uppercase">{t("socialTitle")}</p>
            <ul className="flex flex-wrap gap-2">
              {channels.map((channel) => (
                <li key={channel.network}>
                  <a
                    href={channel.href}
                    aria-label={`${tContact(`channels.${channel.network}`)}${channel.external ? ` (${tCommon("opensInNewTab")})` : ""}`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    {...(channel.external ? externalLinkProps : {})}
                  >
                    <ChannelIcon network={channel.network} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="border-t border-white/5">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-xs sm:flex-row sm:items-center">
          <p>{t("copyright", { year: siteConfig.copyrightYear })}</p>
          <a href={`/${locale}#top`} className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            <ArrowUp size={14} aria-hidden="true" />
            {t("backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
