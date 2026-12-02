import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import type { SectionId, SocialNetwork } from "@/types";

/** Une clases condicionales sin dependencias externas. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Ancla a una sección de la página de inicio en el idioma indicado. */
export function sectionHref(locale: Locale, id: SectionId): string {
  return `/${locale}#${id}`;
}

/** Devuelve la URL de WhatsApp con mensaje predefinido, o null si el número no está configurado. */
export function whatsappUrl(message: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Destino de un CTA de WhatsApp: abre WhatsApp si está configurado; si no, lleva a la sección de contacto. */
export function whatsappOrContact(locale: Locale, message: string): { href: string; external: boolean } {
  const url = whatsappUrl(message);
  return url ? { href: url, external: true } : { href: sectionHref(locale, "contact"), external: false };
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export interface ContactChannel {
  network: SocialNetwork;
  href: string;
  /** Texto visible secundario (correo, usuario, etc.). */
  display: string;
  external: boolean;
}

/**
 * Canales de contacto configurados en siteConfig.
 * Solo se devuelven los que tienen un valor válido, así nunca se publican enlaces rotos.
 */
export function getContactChannels(whatsappMessage: string): ContactChannel[] {
  const channels: ContactChannel[] = [];
  const { email } = siteConfig.contact;
  const { linkedin, github } = siteConfig.social;

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    channels.push({ network: "email", href: `mailto:${email}`, display: email, external: false });
  }

  const wa = whatsappUrl(whatsappMessage);
  if (wa) {
    channels.push({
      network: "whatsapp",
      href: wa,
      display: `+${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}`,
      external: true,
    });
  }

  if (isValidUrl(linkedin)) {
    channels.push({ network: "linkedin", href: linkedin, display: shortUrl(linkedin), external: true });
  }

  if (isValidUrl(github)) {
    channels.push({ network: "github", href: github, display: shortUrl(github), external: true });
  }

  return channels;
}

/** URLs públicas de perfiles para "sameAs" en datos estructurados. */
export function getSameAs(): string[] {
  return [siteConfig.social.linkedin, siteConfig.social.github].filter(isValidUrl);
}

function shortUrl(value: string): string {
  const url = new URL(value);
  return `${url.hostname.replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}`;
}

/** Atributos de seguridad para enlaces externos. */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
