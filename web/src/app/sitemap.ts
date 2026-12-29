import type { MetadataRoute } from "next";
import { CAPABILITIES } from "@/content/capabilities";
import { getPosts, getProjects, getServices } from "@/lib/content";
import { SITE_URL as base } from "@/lib/seo";
import { FLAGSHIP, serviceHref } from "@/lib/site";

/** Pages that exist in both languages. */
const PAIRS = [["", "/fr"], ["/services", "/fr/services"], ["/our-work", "/fr/realisations"], ["/hire-daliwa", "/fr/recruter-daliwa"], ["/contact", "/fr/contact"]];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, posts] = await Promise.all([getServices(), getProjects(), getPosts()]);
  return [
    ...PAIRS.flatMap(([en, fr]) => [en, fr].map((p) => ({ url: `${base}${p}`, alternates: { languages: { en: `${base}${en}`, fr: `${base}${fr}` } } }))),
    ...["/about", "/insights", "/downloads", FLAGSHIP.path, "/privacy", "/legal"].map((p) => ({ url: `${base}${p}` })),
    ...CAPABILITIES.map((c) => ({ url: `${base}/${c.slug}` })),
    ...services.filter((s) => s.slug !== FLAGSHIP.slug).map((s) => ({ url: `${base}${serviceHref(s.slug)}` })),
    ...projects.map((p) => ({ url: `${base}/our-work/${p.slug}` })),
    ...posts.map((p) => ({ url: `${base}/insights/${p.slug}`, lastModified: p.publishedAt })),
  ];
}
