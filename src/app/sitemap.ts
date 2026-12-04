import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1.0 },
    { path: "/nosotros", priority: 0.8 },
    { path: "/servicios", priority: 0.9 },
    { path: "/proyectos", priority: 0.8 },
    { path: "/cuidados", priority: 0.6 },
    { path: "/contacto", priority: 0.7 },
    { path: "/paisajismo-en-ponce", priority: 0.9 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const { path, priority } of routes) {
    const esUrl = `${SITE_URL}${path}`;

    // Spanish only: English pages are noindex so Spanish is what appears in search.
    entries.push({
      url: esUrl,
      priority,
      alternates: { languages: { es: esUrl, "es-PR": esUrl, "x-default": esUrl } },
    });
  }

  return entries;
}
