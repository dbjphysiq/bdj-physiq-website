import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = {
  alternates: bothLanguages("/", "/fr", "fr"),
};

export default function Page() {
  return <HomeView lang="fr" />;
}
