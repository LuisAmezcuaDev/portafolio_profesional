"use client";

import type { MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  currentLocale: Locale;
  groupLabel: string;
  /** Texto accesible por idioma, escrito en ese mismo idioma. */
  localeLabels: Record<Locale, string>;
  className?: string;
}

const NAV_OFFSET = 120;

/** Sección visible en este momento (para conservarla al cambiar de idioma). */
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
 * Funciona sin JavaScript como enlace normal; con JavaScript conserva la sección actual (#hash).
 * Al navegar, el layout de [locale] se vuelve a renderizar y actualiza <html lang>, textos y metadatos.
 */
export function LocaleSwitcher({ currentLocale, groupLabel, localeLabels, className }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const rest = pathname.replace(new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`), "");

  function handleClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    if (target === currentLocale) {
      event.preventDefault();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    router.push(`/${target}${rest}${currentSectionHash()}`);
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
              href={`/${locale}${rest}`}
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
