import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { externalLinkProps } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";

/** Footer mínimo del CV: identidad, contacto laboral y enlace discreto al sitio comercial. */
export async function CvFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Cv" });

  return (
    <footer className="border-t border-white/10 print:hidden">
      <div className="container-page flex flex-col gap-8 py-10 sm:py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo href="#top" label={t("nav.brandHome")} />
          <p className="mt-4 text-sm leading-relaxed">{t("footer.tagline")}</p>
          <p className="mt-2 text-sm">
            <a href={siteConfig.url} className="font-medium text-ice transition-colors hover:text-accent" {...externalLinkProps}>
              {t("footer.commercial")}
            </a>
          </p>
        </div>

        <ul className="grid gap-2.5 text-sm">
          <li>
            <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-ice transition-colors hover:text-accent">
              {siteConfig.contact.email}
            </a>
          </li>
          <li>
            <a href={siteConfig.social.linkedin} className="transition-colors hover:text-accent" {...externalLinkProps}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={siteConfig.social.github} className="transition-colors hover:text-accent" {...externalLinkProps}>
              GitHub
            </a>
          </li>
        </ul>

        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-medium text-ice transition-colors hover:text-accent"
        >
          <ArrowUp size={16} aria-hidden="true" />
          {t("footer.backToTop")}
        </a>
      </div>
      <div className="border-t border-white/5">
        <p className="container-page py-5 text-xs">
          © {siteConfig.copyrightYear} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
