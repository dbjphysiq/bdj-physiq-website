import type { Metadata } from "next";
import { bothLanguages } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = {
  alternates: bothLanguages("/", "/fr", "en"),
};

export default function Page() {
  return <HomeView lang="en" />;
}
