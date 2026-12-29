import Image from "next/image";
import Link from "next/link";
import { COPY, type Lang } from "@/content/copy";
import { Container } from "./Container";

export function Header({ lang }: { lang: Lang }) {
  const { nav, contactLink, otherLang, menu } = COPY[lang];
  const home = lang === "fr" ? "/fr" : "/";
  const other = (cls: string) => (
    <Link href={otherLang.href} hrefLang={lang === "fr" ? "en" : "fr"} aria-label={otherLang.aria} className={cls}>{otherLang.label}</Link>
  );
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-night/95 text-white">
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href={home} aria-label={lang === "fr" ? "DBJ PhysIQ, accueil" : "DBJ PhysIQ home"} className="flex shrink-0 items-center gap-2.5">
          <Image src="/brand-mark-inverse.svg" alt="" width={36} height={36} priority className="h-8 w-8" />
          <span className="font-display text-[17px] font-semibold tracking-tight text-white">DBJ PhysIQ</span>
        </Link>
        <nav aria-label={lang === "fr" ? "Menu principal" : "Main"} className="hidden items-center gap-7 whitespace-nowrap text-[15px] xl:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-mist transition-colors hover:text-white">{n.label}</Link>
          ))}
          <Link href={contactLink.href} className="rounded-full bg-amber px-5 py-2.5 font-medium text-ink transition-colors hover:bg-amber-soft">
            {contactLink.label}
          </Link>
          {other("rounded-full border border-white/25 px-3.5 py-2 font-medium text-white transition-colors hover:border-white/60")}
        </nav>
        {/* Small-screen menu without JavaScript */}
        <div className="flex items-center gap-2.5 xl:hidden">
          {other("rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white")}
          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-full border border-white/20 px-4 py-1.5 text-sm text-white [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">{menu[0]}</span>
              <span className="hidden group-open:inline">{menu[1]}</span>
            </summary>
            <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-white/10 bg-night-2 p-2 shadow-2xl shadow-black/50">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-xl px-3.5 py-3 text-[15px] text-mist hover:bg-white/5 hover:text-white">{n.label}</Link>
              ))}
              <Link href={contactLink.href} className="mt-1 block rounded-xl bg-amber px-3.5 py-3 text-center text-[15px] font-medium text-ink">
                {contactLink.label}
              </Link>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
