import type { Locale } from "@/i18n/routing";
import type { ServiceId } from "@/types";

/**
 * PRECIOS (MXN, antes de IVA)
 * ------------------------------------------------------------------
 * Única fuente de los precios del sitio. Si cambias un número aquí,
 * cambia en las tarjetas, en las preguntas frecuentes y en los datos
 * estructurados. Los textos de cada paquete están en messages (Pricing).
 */

export type PackageId = "landing" | "site" | "store";
export type PlanId = "essential" | "growth" | "professional" | "advanced";

export interface PackageDefinition {
  id: PackageId;
  service: ServiceId;
  price: number;
  /** Días hábiles desde que se reciben textos y fotos. */
  deliveryDays: number;
  recommended: boolean;
}

/** Valores de las filas de la tabla comparativa de planes. */
export type ReportLevel = "none" | "simple" | "full" | "competition";
export type TechnicalLevel = "none" | "basic" | "monthly" | "speed";
export type ContentPlanLevel = "none" | "quarterly" | "monthly";

export interface PlanFeatures {
  /** Cambios pequeños al mes. */
  changes: number;
  /** Artículos de blog al mes. */
  articles: number;
  /** Páginas existentes mejoradas al mes. */
  pages: number;
  /** Publicaciones al mes en el perfil de Google. */
  gbpPosts: number;
  report: ReportLevel;
  keywords: boolean;
  technical: TechnicalLevel;
  contentPlan: ContentPlanLevel;
  /** Llamadas de seguimiento de 30 min al mes. */
  calls: number;
  prioritySupport: boolean;
}

export interface LaunchOffer {
  /** Precio mensual durante el lanzamiento (antes de IVA). */
  price: number;
  /** Último día de la oferta (AAAA-MM-DD, hora de la Ciudad de México). */
  until: string;
}

export interface PlanDefinition {
  id: PlanId;
  /** Precio mensual normal (antes de IVA). */
  price: number;
  /** Plan protagonista: se destaca en toda la página. */
  featured: boolean;
  /** Planes de contenido: llevan "recomendado 3 a 6 meses" y auditoría al pagar por adelantado. */
  content: boolean;
  /** Artículos extra de regalo el primer mes al pagar 6 meses. */
  bonusArticlesOn6Months: number;
  launch: LaunchOffer | null;
  features: PlanFeatures;
}

export const packages: readonly PackageDefinition[] = [
  { id: "landing", service: "websites", price: 6900, deliveryDays: 7, recommended: false },
  { id: "site", service: "websites", price: 11900, deliveryDays: 15, recommended: true },
  { id: "store", service: "web", price: 17900, deliveryDays: 25, recommended: false },
];

/**
 * PLANES MENSUALES (mantenimiento, contenido y SEO)
 * Todos se pagan mes a mes. Pagar 3 o 6 meses por adelantado tiene descuento (prepayOptions).
 */
export const monthlyPlans: readonly PlanDefinition[] = [
  {
    id: "essential",
    price: 1290,
    featured: false,
    content: false,
    bonusArticlesOn6Months: 0,
    launch: null,
    features: { changes: 3, articles: 0, pages: 0, gbpPosts: 0, report: "none", keywords: false, technical: "none", contentPlan: "none", calls: 0, prioritySupport: false },
  },
  {
    id: "growth",
    price: 3990,
    featured: true,
    content: true,
    bonusArticlesOn6Months: 1,
    // Precio de lanzamiento. Cuando pase la fecha, el sitio muestra el precio normal automáticamente
    // (las páginas con precios se regeneran cada 24 horas). Para quitarlo antes, cambia a: launch: null
    launch: { price: 3490, until: "2027-03-31" },
    features: { changes: 8, articles: 2, pages: 2, gbpPosts: 2, report: "simple", keywords: false, technical: "basic", contentPlan: "none", calls: 0, prioritySupport: false },
  },
  {
    id: "professional",
    price: 6990,
    featured: false,
    content: true,
    bonusArticlesOn6Months: 0,
    launch: null,
    features: { changes: 15, articles: 4, pages: 4, gbpPosts: 4, report: "full", keywords: true, technical: "monthly", contentPlan: "quarterly", calls: 1, prioritySupport: true },
  },
  {
    id: "advanced",
    price: 11990,
    featured: false,
    content: true,
    bonusArticlesOn6Months: 0,
    launch: null,
    features: { changes: 25, articles: 8, pages: 8, gbpPosts: 8, report: "competition", keywords: true, technical: "speed", contentPlan: "monthly", calls: 2, prioritySupport: true },
  },
];

/** Descuentos por pagar varios meses por adelantado. No se acumulan con el precio de lanzamiento. */
export const prepayOptions = [
  { months: 3, discount: 0.05 },
  { months: 6, discount: 0.1 },
] as const;

/**
 * Renovación básica desde el segundo año para clientes de paquetes (landing, sitio, tienda):
 * solo hosting, dominio y candado de seguridad. Sin cambios, respaldos ni soporte.
 */
export const renewalPrice = 2900;

/** Rondas de cambios incluidas en cada paquete. */
export const includedRevisions = 2;

/** ¿La oferta de lanzamiento sigue vigente en esta fecha? (fin del día en Ciudad de México, UTC-6). */
export function isLaunchActive(plan: PlanDefinition, now: Date = new Date()): boolean {
  if (!plan.launch) return false;
  const end = new Date(`${plan.launch.until}T23:59:59-06:00`);
  return now.getTime() <= end.getTime();
}

/** Precio mensual que se cobra hoy (lanzamiento si está vigente). */
export function currentMonthlyPrice(plan: PlanDefinition, now: Date = new Date()): number {
  return isLaunchActive(plan, now) && plan.launch ? plan.launch.price : plan.price;
}

export interface PrepayQuote {
  months: number;
  /** Total a pagar por adelantado (antes de IVA), redondeado hacia abajo a la decena. */
  total: number;
  /** Ahorro frente al precio mensual normal. */
  savings: number;
  /** Porcentaje aplicado (0 cuando rige el precio de lanzamiento). */
  discount: number;
  launch: boolean;
}

/**
 * Total al pagar varios meses juntos.
 * Con precio de lanzamiento vigente se cobra ese precio por mes (sin porcentaje extra);
 * después se aplica el descuento normal sobre el precio regular.
 */
export function prepayQuote(plan: PlanDefinition, months: number, discount: number, now: Date = new Date()): PrepayQuote {
  const regularTotal = plan.price * months;
  if (isLaunchActive(plan, now) && plan.launch) {
    const total = plan.launch.price * months;
    return { months, total, savings: regularTotal - total, discount: 0, launch: true };
  }
  const total = Math.floor((regularTotal * (1 - discount)) / 10) * 10;
  return { months, total, savings: regularTotal - total, discount, launch: false };
}

export function packagesFor(service: ServiceId): PackageDefinition[] {
  return packages.filter((item) => item.service === service);
}

/** "$6,900 MXN" en ambos idiomas (la moneda siempre es peso mexicano). */
export function formatPrice(amount: number, locale: Locale): string {
  const number = new Intl.NumberFormat(locale === "es" ? "es-MX" : "en-US", { maximumFractionDigits: 0 }).format(amount);
  return `$${number} MXN`;
}

/**
 * Variables para insertar precios en textos de messages:
 * {landing}, {site}, {store}, {landingDays}..., {renewal}, {revisions},
 * {essential}, {growth}, {professional}, {advanced} (precio mensual vigente) y {plansFrom}.
 */
export function priceVariables(locale: Locale): Record<string, string> {
  const vars: Record<string, string> = {
    renewal: formatPrice(renewalPrice, locale),
    revisions: String(includedRevisions),
    plansFrom: formatPrice(Math.min(...monthlyPlans.map((plan) => currentMonthlyPrice(plan))), locale),
  };
  for (const item of packages) {
    vars[item.id] = formatPrice(item.price, locale);
    vars[`${item.id}Days`] = String(item.deliveryDays);
  }
  for (const plan of monthlyPlans) vars[plan.id] = formatPrice(currentMonthlyPrice(plan), locale);
  return vars;
}

/** Reemplaza {variable} en un texto. Las claves desconocidas se dejan tal cual. */
export function fillVariables(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}
