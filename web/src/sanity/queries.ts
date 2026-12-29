import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  siteTitle, tagline, motto, heroHeadline, heroSubheadline,
  primaryCta, secondaryCta, trustLine,
  valueHeading, valueBody, valuePillars[]{title, text},
  stats[]{value, caption, sourceLabel, sourceUrl},
  ctaHeading, ctaBody, contactEmail, contactPhone, location, legalLine, seoDescription
}`);

export const ABOUT_QUERY = defineQuery(`*[_type == "aboutPage"][0]{
  heading, intro, mission, vision,
  approach[]{title, text}, method[]{title, text}, values[]{title, text},
  founderName, founderRole, founderBio, founderCredentials, publicationUrl,
  "founderPhoto": founderPhoto{asset, alt, hotspot, crop},
  outlook[]{title, text}
}`);

const SERVICE_FIELDS = `
  title, "slug": slug.current, family, order, tagline, summary, lastReviewed, whyNow, statusNote,
  cardBullets, problem, features, benefits, audience, ctaLabel,
  sources[]{label, url}
`;

export const SERVICES_QUERY = defineQuery(`*[_type == "service" && defined(slug.current) && defined(family)] | order(order asc){${SERVICE_FIELDS}}`);

export const SERVICE_QUERY = defineQuery(`*[_type == "service" && defined(family) && slug.current == $slug][0]{${SERVICE_FIELDS}}`);

const PROJECT_FIELDS = `
  title, "slug": slug.current, category, client, country, period, role, summary, overview,
  problem, scope, technologies, deliverables, outcome, limits, links[]{label, url}, featured, order,
  "image": image{asset, alt, hotspot, crop}
`;

export const PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)] | order(order asc){${PROJECT_FIELDS}}`);

export const PROJECT_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{${PROJECT_FIELDS}}`);

export const POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  title, "slug": slug.current, excerpt, publishedAt
}`);

export const POST_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
  title, "slug": slug.current, excerpt, publishedAt, body,
  "mainImage": mainImage{asset, alt, hotspot, crop}
}`);
