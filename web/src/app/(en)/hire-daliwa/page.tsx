import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { HireView } from "@/views/HireView";

export const metadata: Metadata = {
  title: "Hire Dr. Daliwa Joseph Bainamndi: data analyst, data engineer, AI consultant",
  description: "Profile, technical skills, public code, experience, and CVs of Dr. Daliwa Joseph Bainamndi. Open to employment, consulting, and partnerships, remote or international.",
  alternates: bothLanguages("/hire-daliwa", "/fr/recruter-daliwa", "en"),
};

export default function Page() {
  return <HireView lang="en" />;
}
