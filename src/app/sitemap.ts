import type { MetadataRoute } from "next";
import { marketingPages } from "@/content/pages";
import { indexable, siteUrl } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return ["", "graphic-design", "website-design", "seo", "social-media", "reputation-management", ...marketingPages.filter(page => page.path !== "onyx/access").map(page => page.path)].map(path => ({ url: `${siteUrl}/${path ? `${path}/` : ""}` }));
}
