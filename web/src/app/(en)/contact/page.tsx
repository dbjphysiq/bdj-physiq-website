import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss a project, invite Dr. Daliwa Joseph Bainamndi to an interview, or propose a partnership, in English or French.",
  alternates: bothLanguages("/contact", "/fr/contact", "en"),
};

export default function Page() {
  return <ContactView lang="en" />;
}
