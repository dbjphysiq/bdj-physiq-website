import Image from "next/image";
import Link from "next/link";
import { COPY, type Lang } from "@/content/copy";
import type { SiteSettings } from "@/lib/content";
import { Container } from "./Container";

export function Footer({ settings, lang }: { settings: SiteSettings; lang: Lang }) {
  const f = COPY[lang].footer;
  return (
    <footer className="on-dark relative isolate overflow-hidden border-t border-white/10 bg-night-2 text-mist">
      <div aria-hidden className="bg-grid-night absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <Container className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.3fr]">
        <div>
          <Link href={lang === "fr" ? "/fr" : "/"} aria-label="DBJ PhysIQ" className="inline-flex items-center gap-2.5">
            <Image src="/brand-mark-inverse.svg" alt="" width={32} height={32} className="h-8 w-8" />
            <span className="font-display text-lg font-semibold text-white">DBJ PhysIQ</span>
          </Link>
          <p className="mt-5 max-w-xs leading-7">{f.tagline}</p>
        </div>

        <nav aria-label={f.company} className="text-[15px]">
          <p className="text-[17px] font-semibold text-white">{f.company}</p>
          <ul className="mt-5 space-y-3">
            {f.links.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label={f.services} className="text-[15px]">
          <p className="text-[17px] font-semibold text-white">{f.services}</p>
          <ul className="mt-5 space-y-3">
            {f.serviceLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="text-[15px]">
          <p className="text-[17px] font-semibold text-white">{f.contact}</p>
          <ul className="mt-5 space-y-3">
            <li><a href={`mailto:${settings.contactEmail}`} className="break-all hover:text-white">{settings.contactEmail}</a></li>
            {settings.contactPhone && <li><a href={`tel:${settings.contactPhone.replace(/\s/g, "")}`} className="hover:text-white">{settings.contactPhone}</a></li>}
            {settings.location && <li>{lang === "fr" ? "Cameroun" : settings.location}</li>}
            <li className="text-mist/80">{f.hours}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-sm text-mist/70">
          <span>© {new Date().getFullYear()} {settings.legalLine}</span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            {f.legal.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}
          </span>
        </Container>
      </div>
    </footer>
  );
}
