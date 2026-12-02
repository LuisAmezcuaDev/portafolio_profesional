import type { routing } from "@/i18n/routing";
import type messages from "../../messages/es.json";

// Tipado estricto de next-intl: las claves de traducción se validan en compilación
// usando el diccionario en español como referencia.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
