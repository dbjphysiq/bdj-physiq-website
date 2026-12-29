import type { Metadata } from "next";
import type { AboutPage, SiteSettings } from "@/lib/content";
import { GITHUB_URL, LINKEDIN_URL, ORCID_URL } from "@/lib/site";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dbjphysiq.com";

export function rootMetadata(s: SiteSettings, locale: "en_US" | "fr_FR", tagline = s.tagline, description = s.seoDescription): Metadata {
  const title = `${s.siteTitle} | ${tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.siteTitle}` },
    description,
    // No site-wide canonical: each page declares its own (a canonical here
    // would be inherited by every page and point them all at the homepage).
    icons: { icon: "/icon.svg" },
    openGraph: { siteName: s.siteTitle, type: "website", locale, title, description },
    twitter: { card: "summary_large_image", title: s.siteTitle, description },
  };
}

/** Canonical address plus the matching page in the other language. */
export const bothLanguages = (en: string, fr: string, current: "en" | "fr"): Metadata["alternates"] => ({
  canonical: current === "en" ? en : fr,
  languages: { en, fr, "x-default": en },
});

/** Facts for search engines. Only what the page itself already states. */
export const personSchema = (about: AboutPage) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Daliwa Joseph Bainamndi",
  honorificPrefix: "Dr.",
  honorificSuffix: "PhD",
  jobTitle: about.founderRole ?? "Founder and Managing Director",
  url: `${SITE_URL}/hire-daliwa`,
  sameAs: [LINKEDIN_URL, GITHUB_URL, ORCID_URL],
  worksFor: { "@type": "Organization", name: "DBJ PhysIQ Technologies", url: SITE_URL },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Hull" },
    { "@type": "CollegeOrUniversity", name: "University of Ngaoundéré" },
  ],
  knowsLanguage: ["fr", "en"],
  knowsAbout: ["Data analysis", "Data engineering", "Business intelligence", "Machine learning", "AI governance", "Scientific computing"],
});

export const organizationSchema = (s: SiteSettings) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: s.siteTitle,
  url: SITE_URL,
  email: s.contactEmail,
  ...(s.contactPhone ? { telephone: s.contactPhone } : {}),
  description: s.seoDescription,
  address: { "@type": "PostalAddress", addressCountry: "CM" },
  areaServed: "Worldwide",
  availableLanguage: ["English", "French"],
  founder: { "@type": "Person", name: "Daliwa Joseph Bainamndi" },
});
