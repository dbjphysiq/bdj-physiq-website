import type { Metadata } from "next";
import { DownloadList } from "@/components/DownloadList";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { COPY } from "@/content/copy";
import { DOWNLOADS, PUBLICATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Company profile, track record, CVs in English and French, and publications.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero title="Downloads" intro="Documents to share with your team, your selection committee, or your procurement office." />
      <Section border={false} title="The company">
        <DownloadList items={[
          { title: "Company profile", text: "Services, ways to work with us, and company details", href: DOWNLOADS.profileEn },
          { title: "Présentation de l'entreprise", text: "The company profile in French", href: DOWNLOADS.profileFr },
        ]} />
      </Section>
      <Section tone="paper" border={false} title="Dr. Daliwa Joseph Bainamndi">
        <DownloadList items={COPY.en.hire.downloads} />
      </Section>
      <Section border={false} title="Publications" intro="Peer-reviewed papers, on the publishers' websites.">
        <ul className="border-t border-line">
          {PUBLICATIONS.map((p) => (
            <li key={p.doi} className="border-b border-line py-6">
              <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener" className="text-lg font-medium leading-8 text-signal underline-offset-4 hover:underline">{p.title}<span className="sr-only"> (opens in a new tab)</span></a>
              <p className="mt-1">{p.citation}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
