import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cvNavigation } from "@/config/navigation";
import { cvPath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PrintButton } from "./PrintButton";

/**
 * Navbar propio del CV (single page): mismas clases visuales que el Navbar
 * comercial, pero el menú salta a las secciones del CV y el CTA descarga el PDF.
 * Los enlaces son anclas puras (#perfil) para que funcionen igual en
 * cv.amevar.com y en la ruta interna /es/cv.
 */
export async function CvNavbar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Cv" });
  const tLocale = await getTranslations({ locale, namespace: "LocaleSwitcher" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const items = cvNavigation.map((item) => ({ href: `#${item.id}`, label: t(`nav.${item.labelKey}`) }));
  const switcherProps = {
    currentLocale: locale,
    groupLabel: tLocale("label"),
    localeLabels: { es: tLocale("es"), en: tLocale("en") },
    // El selector debe quedarse en el CV: /es/cv ↔ /en/resume, nunca al inicio comercial.
    paths: { es: cvPath("es"), en: cvPath("en") },
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/60 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_32px_rgb(0_0_0/0.35)] backdrop-blur-xl backdrop-saturate-150 print:hidden">
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <Logo href="#top" label={t("nav.brandHome")} />

        <nav aria-label={t("nav.label")} className="hidden md:block">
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
          <PrintButton icon={<Download size={16} aria-hidden="true" />} className="h-10 px-5 text-sm">
            {t("nav.download")}
          </PrintButton>
        </div>

        <MobileMenu
          items={items}
          cta={{ href: "#contacto", label: t("nav.contact") }}
          openLabel={tNav("openMenu")}
          closeLabel={tNav("closeMenu")}
          menuLabel={t("nav.label")}
          localeSwitcher={<LocaleSwitcher {...switcherProps} />}
        />
      </div>
    </header>
  );
}
