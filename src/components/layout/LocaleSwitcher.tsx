"use client";

import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { alternatePath, homePath } from "@/config/routes";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  currentLocale: Locale;
  groupLabel: string;
  /** Texto accesible por idioma, escrito en ese mismo idioma. */
  localeLabels: Record<Locale, string>;
  /**
   * Ruta fija por idioma (p. ej. el CV: /es/cv ↔ /en/resume). Sin esto, el
   * enlace sin JavaScript lleva al inicio comercial del otro idioma y solo
   * el clic con JavaScript traduce la URL actual.
   */
  paths?: Record<Locale, string>;
  className?: string;
}

const NAV_OFFSET = 120;

/** Sección visible en este momento (solo en la página de inicio, para conservarla al cambiar de idioma). */
function currentSectionHash(): string {
  if (window.location.hash) return window.location.hash;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
  let active = "";
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= NAV_OFFSET) active = section.id;
  }
  return active ? `#${active}` : "";
}

/**
 * Selector ES | EN.
 * Sin JavaScript lleva al inicio del otro idioma. Con JavaScript traduce la URL actual,
 * incluidos los slugs (/es/servicios/tiendas-en-linea → /en/services/online-stores),
 * y en la página de inicio conserva la sección visible (#hash).
 */
export function LocaleSwitcher({ currentLocale, groupLabel, localeLabels, paths, className }: LocaleSwitcherProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    if (target === currentLocale) {
      event.preventDefault();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const destination = paths?.[target] ?? alternatePath(window.location.pathname, target);
    const hash = paths || destination === homePath(target) ? currentSectionHash() : "";
    router.push(`${destination}${hash}`);
  }

  return (
    <nav aria-label={groupLabel} className={cn("flex items-center text-xs font-semibold tracking-wider", className)}>
      {routing.locales.map((locale, index) => {
        const active = locale === currentLocale;
        return (
          <span key={locale} className="flex items-center">
            {index > 0 ? (
              <span aria-hidden="true" className="px-1 text-white/20">
                |
              </span>
            ) : null}
            <a
              href={paths?.[locale] ?? homePath(locale)}
              hrefLang={locale}
              lang={locale}
              aria-label={localeLabels[locale]}
              aria-current={active ? "true" : undefined}
              onClick={(event) => handleClick(event, locale)}
              className={cn(
                "inline-flex min-h-9 min-w-9 items-center justify-center rounded-md px-1.5 uppercase transition-colors",
                active ? "text-accent" : "text-muted hover:text-ice",
              )}
            >
              {locale}
            </a>
          </span>
        );
      })}
    </nav>
  );
}
