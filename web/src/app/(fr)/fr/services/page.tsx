import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { ServicesView } from "@/views/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description: "Analyse de données, informatique décisionnelle, ingénierie des données, automatisation, intelligence artificielle et gouvernance de l'IA.",
  alternates: bothLanguages("/services", "/fr/services", "fr"),
};

export default function Page() {
  return <ServicesView lang="fr" />;
}
