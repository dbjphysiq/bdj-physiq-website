import type { NextConfig } from "next";

// Tell browsers not to let other sites frame our pages, guess file types,
// or use features the site does not need.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Retired service pages and the flagship's old service URL. Keep these so
  // links already shared or indexed by search engines still land somewhere useful.
  async redirects() {
    return [
      { source: "/services/calibrated-surrogate-models", destination: "/calibrated-surrogates", permanent: true },
      { source: "/services/governed-operations-copilots", destination: "/services", permanent: true },
      { source: "/services/physiq-accelerators", destination: "/services", permanent: true },
      { source: "/services/packaging-compliance-data-engine", destination: "/services", permanent: true },
      { source: "/projects", destination: "/our-work", permanent: true },
      { source: "/projects/:slug", destination: "/our-work/:slug", permanent: true },
      { source: "/services/ai-solutions-software", destination: "/services", permanent: true },
    ];
  },
  // Shows cache HIT/MISS for every fetch in the terminal during `next dev`.
  logging: { fetches: { fullUrl: true } },
};

export default nextConfig;
