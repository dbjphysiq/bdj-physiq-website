import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { ServicesView } from "@/views/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description: "Data analysis, business intelligence, data engineering, automation, artificial intelligence, and AI governance, in English and French.",
  alternates: bothLanguages("/services", "/fr/services", "en"),
};

export default function Page() {
  return <ServicesView lang="en" />;
}
