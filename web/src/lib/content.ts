import "server-only";
import type { PortableTextBlock } from "next-sanity";
import projectSeed from "@/content/projects.json";
import seed from "@/content/seed-content.json";
import { WITHDRAWN_SERVICES } from "@/lib/site";
import { sanityFetch } from "@/sanity/fetch";
import { isSanityConfigured } from "@/sanity/env";
import {
  ABOUT_QUERY,
  POST_QUERY,
  POSTS_QUERY,
  PROJECT_QUERY,
  PROJECTS_QUERY,
  SERVICE_QUERY,
  SERVICES_QUERY,
  SITE_SETTINGS_QUERY,
} from "@/sanity/queries";

// ---------- Types (mirror the Sanity schemas in /studio/schemaTypes) ----------
export type Link = { label: string; href: string };
export type WebLink = { label: string; url: string };
export type TitleText = { title: string; text: string };
export type Stat = { value: string; caption: string; sourceLabel?: string; sourceUrl?: string };
export type Source = { label: string; url: string };
export type SanityImage = {
  asset?: { _ref: string; _type?: string };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type SiteSettings = {
  siteTitle: string;
  tagline: string;
  motto: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCta: Link;
  secondaryCta?: Link;
  trustLine?: string[];
  valueHeading: string;
  valueBody: string;
  valuePillars?: TitleText[];
  stats?: Stat[];
  ctaHeading: string;
  ctaBody: string;
  contactEmail: string;
  contactPhone?: string;
  location?: string;
  legalLine?: string;
  seoDescription?: string;
};

export type ServiceFamily = "engineering" | "data" | "governance" | "packaged";
export type Service = {
  title: string;
  slug: string;
  family: ServiceFamily;
  order: number;
  tagline: string;
  summary?: string;
  lastReviewed?: string;
  whyNow?: string;
  statusNote?: string;
  cardBullets?: string[];
  problem: string;
  features?: string[];
  benefits?: string[];
  audience?: string;
  ctaLabel?: string;
  sources?: Source[];
};

export type AboutPage = {
  heading: string;
  intro?: string;
  mission: string;
  vision: string;
  approach?: TitleText[];
  method?: TitleText[];
  values?: TitleText[];
  founderName: string;
  founderRole?: string;
  founderBio?: string;
  founderCredentials?: string[];
  publicationUrl?: string;
  founderPhoto?: SanityImage | null;
  outlook?: TitleText[];
};

export type ProjectCategory = "governance" | "evaluation" | "data" | "training";
export type Project = {
  title: string;
  slug: string;
  category: ProjectCategory;
  client: string;
  country: string;
  period: string;
  role: string;
  summary: string;
  overview: string;
  problem?: string | null;
  scope?: string[];
  technologies?: string[] | null;
  deliverables?: string[] | null;
  outcome?: string | null;
  limits?: string | null;
  links?: WebLink[] | null;
  featured?: boolean;
  order: number;
  image?: SanityImage | null;
};

export type PostSummary = { title: string; slug: string; excerpt?: string; publishedAt?: string };
export type Post = PostSummary & {
  // Sanity returns Portable Text; the offline fallback uses plain paragraphs.
  body?: PortableTextBlock[] | string[];
  mainImage?: SanityImage | null;
};

// ---------- Cache tags ----------
// The webhook sends [_type, _type + ":" + slug]; these must match.
export const tags = {
  settings: "siteSettings",
  about: "aboutPage",
  services: "service",
  service: (slug: string) => `service:${slug}`,
  projects: "project",
  project: (slug: string) => `project:${slug}`,
  posts: "post",
  post: (slug: string) => `post:${slug}`,
};

// ---------- Data access (Sanity first, seed content as fallback) ----------
const fallback = seed as unknown as {
  siteSettings: SiteSettings;
  aboutPage: AboutPage;
  services: Service[];
  posts: Post[];
};
const fallbackProjects = projectSeed as unknown as Project[];

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await sanityFetch<SiteSettings>({ query: SITE_SETTINGS_QUERY, tags: [tags.settings] });
  // The company's positioning lives in code (see src/content/copy.ts) so that the
  // homepage, page titles and search descriptions always change together.
  return {
    ...(data ?? fallback.siteSettings),
    tagline: "Data engineering, analytics, and artificial intelligence",
    location: "Cameroon",
    seoDescription:
      "DBJ PhysIQ Technologies is a founder-led consultancy in Cameroon. We build data systems, automate workflows, improve reporting, and implement AI, in English and French.",
  };
}

export async function getAbout(): Promise<AboutPage> {
  const data = await sanityFetch<AboutPage>({ query: ABOUT_QUERY, tags: [tags.about] });
  const about = data ?? fallback.aboutPage;
  // Dr. Bainamndi is the first author of the 2026 paper. An older version of the
  // text in Sanity says "Co-author"; correct it here so the site is right either way.
  return {
    ...about,
    intro:
      "DBJ PhysIQ Technologies is a founder-led data and AI consultancy based in Cameroon. We work with companies, public institutions, and development organizations, in English and French.",
    outlook: about.outlook?.map((o) => ({ ...o, text: o.text.replace(/, EU AI Act evidence, and packaging compliance data/, " and EU AI Act evidence") })),
    // Older biography text in Sanity still lists a consultancy that is no longer
    // shown on the site. Remove this line once the text is updated in Sanity.
    founderBio: about.founderBio?.replace(/, is a member of the consultant team[^,]*, and leads/, " and leads"),
    founderCredentials: about.founderCredentials?.map((c) => c.replace(/^Co-author\b/, "Author")),
  };
}

export async function getServices(): Promise<Service[]> {
  const data = await sanityFetch<Service[]>({ query: SERVICES_QUERY, tags: [tags.services] });
  const services = data && data.length ? data : fallback.services;
  return services.filter((s) => !WITHDRAWN_SERVICES.includes(s.slug));
}

export async function getService(slug: string): Promise<Service | null> {
  if (WITHDRAWN_SERVICES.includes(slug)) return null;
  const data = await sanityFetch<Service>({
    query: SERVICE_QUERY,
    params: { slug },
    tags: [tags.services, tags.service(slug)],
  });
  if (data) return data;
  // Once Sanity is connected, a slug that is not in Sanity is a 404
  // (unless the dataset has no services yet).
  if (isSanityConfigured && !(await getServices()).some((s) => s.slug === slug)) return null;
  return fallback.services.find((s) => s.slug === slug) ?? null;
}

/** Projects come from Sanity once at least one is published there, and from projects.json until then. */
export async function getProjects(): Promise<Project[]> {
  const data = await sanityFetch<Project[]>({ query: PROJECTS_QUERY, tags: [tags.projects] });
  return data && data.length ? data : fallbackProjects;
}

export async function getProject(slug: string): Promise<Project | null> {
  const data = await sanityFetch<Project>({
    query: PROJECT_QUERY,
    params: { slug },
    tags: [tags.projects, tags.project(slug)],
  });
  if (data) return data;
  if (isSanityConfigured && (await getProjects()) !== fallbackProjects) return null;
  return fallbackProjects.find((p) => p.slug === slug) ?? null;
}

export async function getPosts(): Promise<PostSummary[]> {
  const data = await sanityFetch<PostSummary[]>({ query: POSTS_QUERY, tags: [tags.posts] });
  return data && data.length ? data : fallback.posts;
}

export async function getPost(slug: string): Promise<Post | null> {
  const data = await sanityFetch<Post>({
    query: POST_QUERY,
    params: { slug },
    tags: [tags.posts, tags.post(slug)],
  });
  if (data) return data;
  if (isSanityConfigured && (await getPosts()) !== fallback.posts) return null;
  return fallback.posts.find((p) => p.slug === slug) ?? null;
}
