import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Parlez-nous d'un projet, proposez un entretien à Dr Daliwa Joseph Bainamndi ou un partenariat, en français ou en anglais.",
  alternates: bothLanguages("/contact", "/fr/contact", "fr"),
};

export default function Page() {
  return <ContactView lang="fr" />;
}
