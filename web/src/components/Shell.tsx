import { AssistantWidget } from "@/components/AssistantWidget";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { Lang } from "@/content/copy";
import { getSiteSettings } from "@/lib/content";
import { fontClasses } from "@/lib/fonts";

/** The document around every page: language, fonts, menu and footer. */
export async function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <html lang={lang === "fr" ? "fr" : "en-US"} className={fontClasses}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink">
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer settings={settings} lang={lang} />
        {process.env.ANTHROPIC_API_KEY ? <AssistantWidget /> : null}
      </body>
    </html>
  );
}
