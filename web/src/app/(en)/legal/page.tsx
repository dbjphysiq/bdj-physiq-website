import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Legal information",
  description: "Company registration, publisher, hosting, and terms for the use of this website.",
  alternates: { canonical: "/legal" },
};

export default async function LegalPage() {
  const s = await getSiteSettings();
  return (
    <TextPage title="Legal information" intro="Who publishes this website, and on what terms.">
      <h2>Publisher</h2>
      <p>{s.legalLine}</p>
      <p>Managing Director and person responsible for this site: Dr. Daliwa Joseph Bainamndi.</p>
      <p>Contact: <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>{s.contactPhone ? `, ${s.contactPhone}` : ""}.</p>
      <h2>Hosting</h2>
      <p>This site is hosted by Vercel Inc., United States.</p>
      <h2>Our work and the names on this site</h2>
      <p>The projects on this site are the professional record of our founder, carried out personally or through the organizations named. Naming an organization does not mean that it endorses DBJ PhysIQ Technologies.</p>
      <h2>Use of the content</h2>
      <p>The text, design, and documents on this site belong to DBJ PhysIQ Technologies unless stated otherwise. You may share them with credit and a link. Publications belong to their authors and publishers.</p>
      <h2>Information and offers</h2>
      <p>The content of this site is for general information. Durations are typical. Only a written agreement signed by both parties commits the company.</p>
    </TextPage>
  );
}
