import { getTranslations } from "next-intl/server";
import { mainNavigation } from "@/config/navigation";
import type { Locale } from "@/i18n/routing";
import { navHref, sectionHref } from "@/lib/utils";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ContactInline } from "@/components/contact/ContactStrip";

export async function Navbar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Nav" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tLocale = await getTranslations({ locale, namespace: "LocaleSwitcher" });

  const items = mainNavigation.map((item) => ({ href: navHref(locale, item), label: t(item.labelKey) }));
  const cta = { href: sectionHref(locale, "contact"), label: t("cta") };
  const switcherProps = {
    currentLocale: locale,
    groupLabel: tLocale("label"),
    localeLabels: { es: tLocale("es"), en: tLocale("en") },
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/60 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_32px_rgb(0_0_0/0.35)] backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <Logo href={`/${locale}`} label={tCommon("brandHome")} />

        <nav aria-label={t("label")} className="hidden md:block">
          <ul className="flex items-center gap-0.5 lg:gap-1.5">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-2.5 text-sm font-medium text-muted transition-colors hover:text-ice lg:px-3"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LocaleSwitcher {...switcherProps} />
          <a
            href={cta.href}
            className="inline-flex h-10 items-center rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-colors hover:bg-[#ff3345] active:bg-[#b70a18]"
          >
            {cta.label}
          </a>
        </div>

        <MobileMenu
          items={items}
          cta={cta}
          openLabel={t("openMenu")}
          closeLabel={t("closeMenu")}
          menuLabel={t("mobileLabel")}
          localeSwitcher={<LocaleSwitcher {...switcherProps} />}
          contact={<ContactInline locale={locale} showIntro={false} className="sm:flex-col sm:items-start sm:gap-1" />}
        />
      </div>
    </header>
  );
}
