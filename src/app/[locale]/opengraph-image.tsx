import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateImageMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return [{ id: "og", alt: t("ogImageAlt"), size, contentType }];
}

/** Imagen Open Graph generada por idioma (sin archivos pesados en /public). */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#090D16",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 70% 30%, #1E293B 0%, transparent 70%), radial-gradient(circle at 80% 20%, rgba(56,189,248,0.18) 0%, transparent 40%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid rgba(56,189,248,0.45)",
              background: "rgba(56,189,248,0.12)",
              color: "#38BDF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 8 }}>{siteConfig.brand}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{siteConfig.name}</div>
          <div style={{ marginTop: 22, fontSize: 38, fontWeight: 700, color: "#38BDF8" }}>{t("ogTagline")}</div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#94A3B8" }}>{t("ogLine")}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#94A3B8" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#10B981" }} />
          {siteConfig.domain}
        </div>
      </div>
    ),
    size,
  );
}
