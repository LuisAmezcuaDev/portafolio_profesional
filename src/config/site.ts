import type { SiteConfig } from "@/types";

/**
 * CONFIGURACIÓN CENTRAL DEL SITIO
 * ------------------------------------------------------------------
 * Todos los datos personales, de contacto y de marca viven aquí.
 * Ningún componente debe escribir estos valores directamente.
 *
 * Si dejas un campo vacío (""), el sitio oculta ese enlace automáticamente,
 * así nunca aparece un enlace roto.
 *
 * Mientras whatsappNumber esté vacío, los botones de WhatsApp llevan a la
 * sección de contacto (#contact) en lugar de abrir WhatsApp.
 */
export const siteConfig: SiteConfig = {
  name: "Luis Antonio Amezcua Vargas",
  givenName: "Luis Antonio",
  familyName: "Amezcua Vargas",
  brand: "AMEVAR",
  domain: "amevar.com",
  url: "https://amevar.com",
  available: true,
  copyrightYear: 2026,
  country: "MX",

  contact: {
    email: "la_amevar@outlook.com",
    // Número provisional. Código de país + 10 dígitos, sin espacios ni signos.
    whatsappNumber: "524341555378",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/luis-amezcua-vargas",
    github: "https://github.com/LuisAmezcuaDev",
  },
};
