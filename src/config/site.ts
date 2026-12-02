import type { SiteConfig } from "@/types";

/**
 * CONFIGURACIÓN CENTRAL DEL SITIO
 * ------------------------------------------------------------------
 * Todos los datos personales, de contacto y de marca viven aquí.
 * Ningún componente debe escribir estos valores directamente.
 *
 * DATOS PENDIENTES (PENDIENTE): los campos vacíos ("") no se publican.
 * El sitio oculta automáticamente cada enlace que no tenga valor, así
 * nunca aparece un enlace roto. Cuando completes un campo, el enlace
 * aparece solo en Contacto, Footer y en los datos estructurados.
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
    // PENDIENTE: correo profesional, por ejemplo "contacto@amevar.com"
    email: "",
    // PENDIENTE: número con código de país y sin espacios ni signos, por ejemplo "52" + 10 dígitos
    whatsappNumber: "",
  },

  social: {
    // PENDIENTE: URL completa, por ejemplo "https://www.linkedin.com/in/tu-usuario"
    linkedin: "",
    // PENDIENTE: URL completa, por ejemplo "https://github.com/tu-usuario"
    github: "",
  },
};
