import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "@/lib/seo.mjs";
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map(path => ({ url: SITE_URL + path }));
}
