import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/planes", "/contacto", "/servicios-personales", "/privacidad", ...SERVICES.map((s) => `/servicios/${s.slug}`)];
  return pages.map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/servicios") || p === "/planes" ? 0.8 : 0.5,
  }));
}
