import type { MetadataRoute } from "next";
import { site } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["/", "/products/", "/case-studies/", "/case-studies/reputation-response/", "/case-studies/web-platform-migration/", "/case-studies/local-search-diagnostics/", "/case-studies/content-engine/", "/cookhouse/", "/about/", "/build-with-us/"]
    .map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 }));
}
