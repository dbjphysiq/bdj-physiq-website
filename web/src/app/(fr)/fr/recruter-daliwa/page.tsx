import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { HireView } from "@/views/HireView";

export const metadata: Metadata = {
  title: "Recruter Dr Daliwa Joseph Bainamndi : analyste, ingénieur des données, consultant en IA",
  description: "Profil, compétences techniques, code public, expérience et CV de Dr Daliwa Joseph Bainamndi. Ouvert à un emploi, à des missions et à des partenariats, à distance ou à l'international.",
  alternates: bothLanguages("/hire-daliwa", "/fr/recruter-daliwa", "fr"),
};

export default function Page() {
  return <HireView lang="fr" />;
}
