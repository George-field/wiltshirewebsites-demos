import type { MetadataRoute } from "next";
import { SERVICES } from "./_site/chrome";
import { SITE_URL } from "./_site/url";
import { AREAS } from "./areas/AreaDetail";

// Priority ranks the key pages: home, then the town pages people search for ("chippenham taxis"), then the rest.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${SITE_URL}${path}`, priority, changeFrequency });
  return [
    page("", 1, "weekly"),
    page("/areas", 0.9),
    ...Object.keys(AREAS).map((slug) => page(`/areas/${slug}`, 0.9)),
    page("/services", 0.8),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.7)),
    page("/vehicles", 0.6),
    page("/contact", 0.6),
  ];
}
