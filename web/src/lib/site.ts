/**
 * Site-wide facts that live in code rather than in Sanity.
 * Edit here; every page picks the change up on the next deploy.
 */

/**
 * Founder portrait served from /public. A photo uploaded in the Sanity Studio
 * (About page > Founder photo) takes precedence over this file.
 * Set to null to show the monogram card instead.
 */
export const FOUNDER_PHOTO_SRC: string | null = null;

/** Pilot terms. No prices here: cost is discussed with each client by phone or email. */
export const PILOT = {
  weeks: "4 to 8 weeks",
  cost: "Discussed with you by phone or email, and agreed before work begins",
};

/** The peer-reviewed paper behind the method. */
export const PAPER = {
  title:
    "Physics-Informed Machine Learning for Micro-Perforated Panels: Reproducible Prediction, Uncertainty, and Design Optimization",
  venue: "Journal of the Acoustical Society of America",
  citation: "J. Acoust. Soc. Am. 160, 1001–1010 (2026)",
  doi: "10.1121/10.0044535",
};

/* ───────────── Service structure and page copy ───────────── */

/** The flagship service has its own page instead of a standard service page. */
export const FLAGSHIP = {
  slug: "calibrated-surrogate-models",
  path: "/calibrated-surrogates",
};

/** Link to a service: the flagship goes to its own page. */
export const serviceHref = (slug: string) => (slug === FLAGSHIP.slug ? FLAGSHIP.path : `/services/${slug}`);

/** The four service families, in page order. Page copy for each language is in src/content/copy.ts. */
export const FAMILY_KEYS = ["analysis", "engineering", "ai", "governance"] as const;
export type FamilyKey = (typeof FAMILY_KEYS)[number];

/** Where each detailed service page belongs. Services added later in Sanity fall back to their Sanity family. */
const SERVICE_FAMILY: Record<string, FamilyKey> = {
  "analytics-reporting": "analysis",
  "climate-agricultural-risk-analytics": "analysis",
  "data-engineering-migration": "engineering",
  "calibrated-surrogate-models": "ai",
  "industrial-ai-process-modelling": "ai",
  "measurement-experiment-design": "ai",
};
export const familyOf = (s: { slug: string; family: string }): FamilyKey =>
  SERVICE_FAMILY[s.slug] ?? (s.family === "data" ? "engineering" : s.family === "engineering" ? "ai" : "governance");

/** Services withdrawn from the catalogue. They are hidden even while they still exist in Sanity. */
export const WITHDRAWN_SERVICES = ["packaging-compliance-data-engine"];

/** "How we work" commitments. The last one is shown with emphasis. */
export const HOW_WE_WORK = [
  "A written scope before any work starts. You know what you are getting and what you are not.",
  "Pilots of four to eight weeks, with the cost agreed with you before we start. No open-ended engagements.",
  "A decision to continue, change course, or stop at the end of a pilot, with no obligation either way.",
  "We agree where data will be stored and processed before work begins. Any transfer follows the access controls and data-handling terms set for the engagement.",
  "Every forecast reports its uncertainty. You can see how far to trust each number.",
  "Documentation an auditor can follow: inputs, method, assumptions, limits.",
  "You keep the code. We hand over the scripts, the environment specification and the documentation, and we will train your team to run it.",
];

/** Shown beside the founder profile on the About page. */
export const METHODS_NOTE =
  "We publish our methods. If a claim on this site matters to your decision, ask us for the paper or the code behind it.";

/** The main contact button label, used site-wide. */
export const CONTACT_CTA = "Discuss a project";

/* ───────────── Projects ───────────── */

export const PROJECT_CATEGORIES = [
  { key: "governance", title: "AI governance" },
  { key: "evaluation", title: "Evaluation and strategy" },
  { key: "data", title: "Data and modeling" },
  { key: "training", title: "Training and programs" },
] as const;

export const categoryTitle = (key: string) => PROJECT_CATEGORIES.find((c) => c.key === key)?.title ?? "Project";

/** Shown wherever projects are listed, so nobody mistakes them for company contracts. */
export const PROJECTS_NOTE =
  "This is the professional record of our founder, Dr. Daliwa Joseph Bainamndi, who carried out the work personally or through the organizations named. These were not contracts held by DBJ PhysIQ Technologies, which was registered in October 2026.";

/** Peer-reviewed papers, newest first. Dr. Bainamndi is the first author of each. */
export const PUBLICATIONS = [
  { title: PAPER.title, citation: PAPER.citation, doi: PAPER.doi },
  {
    title:
      "Assessing acoustic performance of building material: A finite element model for 3D printed multilayer micro-perforated panels with compressed earth blocks",
    citation: "Building Acoustics 31(3), 247–267 (2024)",
    doi: "10.1177/1351010X241265241",
  },
  {
    title: "High Temperature Effect on Absorption Coefficient of M‑MPPs and Sandwich Structures Coupled with MPPs",
    citation: "Open Journal of Acoustics 10(1), 1–18 (2020)",
    doi: "10.4236/oja.2020.101001",
  },
];

/* ───────────── Contact and profile links ───────────── */

export const GITHUB_URL = "https://github.com/bdjjo";
export const LINKEDIN_URL = "https://www.linkedin.com/in/daliwa-joseph-bainamndi-ph-d-514006100/";
export const ORCID_URL = "https://orcid.org/0000-0001-5674-3258";

/** Files in /public/downloads. */
export const DOWNLOADS = {
  cvData: "/downloads/Daliwa_Bainamndi_CV_Data_Analysis_and_Engineering.pdf",
  cvAi: "/downloads/Daliwa_Bainamndi_CV_AI_and_Machine_Learning.pdf",
  cvGovernance: "/downloads/Daliwa_Bainamndi_CV_AI_Governance_and_Evaluation.pdf",
  cvFr: "/downloads/Daliwa_Bainamndi_CV_FR.pdf",
  trackRecord: "/downloads/Daliwa_Bainamndi_Track_Record.pdf",
  profileEn: "/downloads/DBJ_PhysIQ_Company_Profile.pdf",
  profileFr: "/downloads/DBJ_PhysIQ_Presentation_FR.pdf",
};

/** Opens an email with the subject and the questions already filled in. */
export const mailto = (to: string, subject: string, lines: string[] = []) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}${lines.length ? `&body=${encodeURIComponent(lines.map((l) => `${l}: `).join("\n"))}` : ""}`;
