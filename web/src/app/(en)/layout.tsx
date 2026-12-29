import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Shell } from "@/components/Shell";
import { getSiteSettings } from "@/lib/content";
import { rootMetadata } from "@/lib/seo";

export const viewport: Viewport = { themeColor: "#050d1a" };

export async function generateMetadata(): Promise<Metadata> {
  return rootMetadata(await getSiteSettings(), "en_US");
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
