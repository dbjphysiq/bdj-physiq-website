import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Shell } from "@/components/Shell";
import { getSiteSettings } from "@/lib/content";
import { rootMetadata } from "@/lib/seo";

export const viewport: Viewport = { themeColor: "#050d1a" };

export async function generateMetadata(): Promise<Metadata> {
  return rootMetadata(await getSiteSettings(), "fr_FR", "Données, analyse et intelligence artificielle",
    "DBJ PhysIQ Technologies, cabinet de conseil basé au Cameroun : ingénierie des données, automatisation, rapports et solutions d'IA, en français et en anglais.");
}

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="fr">{children}</Shell>;
}
