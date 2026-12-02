import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand} | ${siteConfig.name}`,
    short_name: siteConfig.brand,
    description: "Desarrollador Web y Consultor SEO",
    start_url: "/es",
    display: "standalone",
    background_color: "#090D16",
    theme_color: "#090D16",
    lang: "es-MX",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
